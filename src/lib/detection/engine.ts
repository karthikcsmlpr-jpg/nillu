import { CATEGORY_METADATA } from "@/lib/detection/categories";
import { DETECTION_RULES, type DetectionRule } from "@/lib/detection/rules";
import { inspectUrlsLocally } from "@/lib/detection/urlInspector";
import type {
  CategorySeverity,
  DetectedCategoryDetail,
  ManipulationCategory,
  RiskLevel,
  ScamAnalysisResult,
  SuspiciousPhraseEvidence,
  UrlSafetyNotice,
} from "@/types/scam";

const SEVERITY_RANK: Record<CategorySeverity, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
};

const RISK_LABELS: Record<RiskLevel, string> = {
  HIGH: "HIGH RISK",
  MEDIUM: "MEDIUM RISK",
  LOW_SIGNALS: "LOW SIGNALS DETECTED",
};

const STANDARD_LIMITATIONS =
  "NILLU analyzes text and call descriptions for social engineering patterns and does not fetch links or verify whether an audio recording is AI-generated. Even when few signals appear, no automated tool can guarantee a message is completely safe—never share OTPs, PINs, or money without independent verification.";

interface RawEvidenceMatch {
  phrase: string;
  start: number;
  end: number;
  category: ManipulationCategory;
  severity: CategorySeverity;
  weight: number;
  isCriticalSignal: boolean;
  reason: string;
}

function getContextWindow(text: string, start: number, end: number): string {
  const windowStart = Math.max(0, start - 35);
  const windowEnd = Math.min(text.length, end + 35);
  return text.slice(windowStart, windowEnd);
}

function collectRuleMatches(text: string): RawEvidenceMatch[] {
  const matches: RawEvidenceMatch[] = [];

  for (const rule of DETECTION_RULES) {
    const flags = rule.pattern.flags.includes("g")
      ? rule.pattern.flags
      : `${rule.pattern.flags}g`;
    const regex = new RegExp(rule.pattern.source, flags);

    for (const match of text.matchAll(regex)) {
      const matchedText = match[0];
      const start = match.index ?? -1;
      if (!matchedText || start < 0) {
        continue;
      }

      const end = start + matchedText.length;
      if (rule.ignoreIfContextMatches) {
        const context = getContextWindow(text, start, end);
        if (rule.ignoreIfContextMatches.test(context)) {
          continue;
        }
      }

      const trimmed = matchedText.trim();
      if (!trimmed) {
        continue;
      }

      matches.push({
        phrase: trimmed,
        start,
        end,
        category: rule.category,
        severity: rule.severity,
        weight: rule.weight,
        isCriticalSignal: Boolean(rule.isCriticalSignal),
        reason: rule.reason,
      });
    }
  }

  return matches;
}

function deduplicateEvidence(
  matches: RawEvidenceMatch[],
  urlWarnings: UrlSafetyNotice[]
): SuspiciousPhraseEvidence[] {
  const sorted = [...matches].sort((a, b) => {
    const sevDiff = SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity];
    if (sevDiff !== 0) {
      return sevDiff;
    }
    return b.phrase.length - a.phrase.length;
  });

  const result: SuspiciousPhraseEvidence[] = [];
  const seenPhrases = new Set<string>();

  for (const item of sorted) {
    const normalized = item.phrase.toLowerCase();
    if (seenPhrases.has(normalized)) {
      continue;
    }
    seenPhrases.add(normalized);
    result.push({
      phrase: item.phrase,
      category: item.category,
      reason: item.reason,
    });
  }

  for (const warning of urlWarnings) {
    const normalizedUrl = warning.url.toLowerCase();
    if (!seenPhrases.has(normalizedUrl)) {
      seenPhrases.add(normalizedUrl);
      result.push({
        phrase: warning.url,
        category: "deceptive_offers_and_links",
        reason: warning.reason,
      });
    }
  }

  return result.slice(0, 10);
}

function calculateRiskScore(
  matches: RawEvidenceMatch[],
  urlWarnings: UrlSafetyNotice[]
): {
  riskScore: number;
  hasCriticalSignal: boolean;
  categories: DetectedCategoryDetail[];
} {
  const categoryStats = new Map<
    ManipulationCategory,
    { maxWeight: number; hitCount: number; maxSeverity: CategorySeverity }
  >();

  let hasCriticalSignal = false;

  for (const m of matches) {
    if (m.isCriticalSignal) {
      hasCriticalSignal = true;
    }
    const existing = categoryStats.get(m.category);
    if (!existing) {
      categoryStats.set(m.category, {
        maxWeight: m.weight,
        hitCount: 1,
        maxSeverity: m.severity,
      });
    } else {
      existing.hitCount += 1;
      existing.maxWeight = Math.max(existing.maxWeight, m.weight);
      if (SEVERITY_RANK[m.severity] > SEVERITY_RANK[existing.maxSeverity]) {
        existing.maxSeverity = m.severity;
      }
    }
  }

  for (const warning of urlWarnings) {
    const severity: CategorySeverity =
      warning.severity === "high" ? "high" : "medium";
    const weight = warning.severity === "high" ? 26 : 18;
    const existing = categoryStats.get("deceptive_offers_and_links");
    if (!existing) {
      categoryStats.set("deceptive_offers_and_links", {
        maxWeight: weight,
        hitCount: 1,
        maxSeverity: severity,
      });
    } else {
      existing.hitCount += 1;
      existing.maxWeight = Math.max(existing.maxWeight, weight);
      if (SEVERITY_RANK[severity] > SEVERITY_RANK[existing.maxSeverity]) {
        existing.maxSeverity = severity;
      }
    }
  }

  let rawScore = 0;
  for (const stat of categoryStats.values()) {
    const repeatBonus = Math.min(stat.hitCount - 1, 2) * 5;
    rawScore += stat.maxWeight + repeatBonus;
  }

  // Multi-tactic social engineering synergy bonus
  if (categoryStats.size >= 3) {
    rawScore += 12;
  } else if (categoryStats.size === 2) {
    rawScore += 6;
  }

  // Critical deterministic floor so severe threats always score HIGH RISK
  if (hasCriticalSignal) {
    rawScore = Math.max(rawScore, 76);
  }

  const riskScore = Math.min(100, Math.max(0, Math.round(rawScore)));

  const categories: DetectedCategoryDetail[] = Array.from(
    categoryStats.entries()
  )
    .map(([id, stat]) => {
      const meta = CATEGORY_METADATA[id];
      return {
        id,
        label: meta.label,
        severity: stat.maxSeverity,
        description: meta.description,
      };
    })
    .sort((a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity]);

  return { riskScore, hasCriticalSignal, categories };
}

export function classifyRiskLevel(score: number): RiskLevel {
  if (score >= 65) {
    return "HIGH";
  }
  if (score >= 30) {
    return "MEDIUM";
  }
  return "LOW_SIGNALS";
}

export function getRiskLabel(level: RiskLevel): string {
  return RISK_LABELS[level];
}

function buildLegitimateContextNote(text: string): string | undefined {
  const looksLikeStandardAlert =
    /\b(?:debited|credited|available\s+balance|a\/c\s*\*+|ending\s+in\s+\d{4})\b/i.test(
      text
    ) &&
    /\b(?:call\s+(?:the\s+)?(?:customer\s+care\s+)?number\s+(?:printed\s+)?on\s+(?:the\s+)?back\s+of\s+your(?:\s+bank)?\s+card|never\s+share\s+your\s+otp)\b/i.test(
      text
    );

  if (looksLikeStandardAlert) {
    return "This resembles a standard informational notification: it provides transaction details without demanding an OTP, remote app, urgent transfer, or click on an unverified link.";
  }

  return undefined;
}

function buildSummary(
  riskLevel: RiskLevel,
  categories: DetectedCategoryDetail[],
  legitimateNote?: string
): string {
  if (categories.length === 0) {
    if (legitimateNote) {
      return `${legitimateNote} If you did not recognize the transaction itself, contact your bank using the official number on the back of your card.`;
    }
    return "No known psychological manipulation or credential-theft phrases were found in this text. Stay cautious: if the sender unexpectedly asks for money, secrecy, or personal codes later, pause and verify through an official channel.";
  }

  const categoryLabels = categories.slice(0, 3).map((c) => c.label.toLowerCase());
  const joined =
    categoryLabels.length === 1
      ? categoryLabels[0]
      : `${categoryLabels.slice(0, -1).join(", ")} and ${categoryLabels.at(-1)}`;

  if (riskLevel === "HIGH") {
    return `Strong signs of scam manipulation were detected, including ${joined}. Do not send money, share codes, or follow instructions from this sender until you verify independently.`;
  }

  return `Some warning signs were detected (${joined}). Pause before taking action and confirm the request directly through an official phone number or trusted family member.`;
}

function buildFraudsterGoal(categories: DetectedCategoryDetail[]): string {
  const primary = categories[0];
  if (!primary) {
    return "No clear manipulative demand was identified in this message.";
  }
  return CATEGORY_METADATA[primary.id].fraudsterGoal;
}

function buildRecommendedActions(
  categories: DetectedCategoryDetail[],
  riskLevel: RiskLevel
): string[] {
  if (categories.length === 0) {
    return [
      "Verify any unexpected claim directly through your official bank app, saved contact list, or the number printed on your bank card.",
      "Do not share OTPs, PINs, passwords, or transfer money if the conversation shifts into urgency or secrecy.",
    ];
  }

  const actions: string[] = [];
  const seen = new Set<string>();

  for (const cat of categories) {
    for (const action of CATEGORY_METADATA[cat.id].recommendedActions) {
      if (!seen.has(action)) {
        seen.add(action);
        actions.push(action);
      }
    }
  }

  if (riskLevel === "HIGH") {
    const helplineNote =
      "If you have already shared financial details or transferred money, contact your bank immediately, call India's Cybercrime Helpline 1930, or report at https://cybercrime.gov.in.";
    if (!seen.has(helplineNote)) {
      actions.push(helplineNote);
    }
  }

  return actions.slice(0, 5);
}

/**
 * Deterministic local rule-based detection engine.
 * Works completely offline with zero external API keys or network calls.
 */
export function runLocalScamDetection(rawText: string): ScamAnalysisResult {
  const text = rawText.trim();
  const urlWarnings = inspectUrlsLocally(text);
  const matches = collectRuleMatches(text);
  const { riskScore, hasCriticalSignal, categories } = calculateRiskScore(
    matches,
    urlWarnings
  );

  const riskLevel = classifyRiskLevel(riskScore);
  const suspiciousPhrases = deduplicateEvidence(matches, urlWarnings);
  const legitimateContextNote =
    categories.length === 0 ? buildLegitimateContextNote(text) : undefined;

  const hasFamilySignal = categories.some(
    (c) => c.id === "family_emergency_impersonation"
  );
  const confidenceAndLimitations = hasFamilySignal
    ? `Analyzed locally with deterministic social-engineering rules. Note: NILLU inspects text and descriptions only—it cannot determine whether an audio call or voice clip is AI-generated. Always call your relative on their previously saved number. ${STANDARD_LIMITATIONS}`
    : `Analyzed locally with deterministic social-engineering rules. ${STANDARD_LIMITATIONS}`;

  return {
    riskScore,
    riskLevel,
    riskLabel: getRiskLabel(riskLevel),
    summary: buildSummary(riskLevel, categories, legitimateContextNote),
    detectedCategories: categories,
    suspiciousPhrases,
    fraudsterGoal: buildFraudsterGoal(categories),
    recommendedActions: buildRecommendedActions(categories, riskLevel),
    confidenceAndLimitations,
    analysisMode: "local_only",
    modeLabel: "Local Rule Engine (AI Unavailable)",
    aiDowngradePrevented: false,
    urlWarnings,
    isUrgentInterventionRecommended:
      riskLevel === "HIGH" || hasCriticalSignal,
    hasCriticalDeterministicSignal: hasCriticalSignal,
    legitimateContextNote,
  };
}

export type { DetectionRule };
