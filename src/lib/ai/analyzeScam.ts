import { CATEGORY_METADATA } from "@/lib/detection/categories";
import {
  classifyRiskLevel,
  getRiskLabel,
  runLocalScamDetection,
} from "@/lib/detection/engine";
import {
  analyzeWithGemini,
  type GeminiAnalyzeFn,
} from "@/lib/ai/geminiAnalyzer";
import {
  findExactSubstringInInput,
  type AiAnalysisPayload,
} from "@/lib/validation/schemas";
import type {
  DetectedCategoryDetail,
  ManipulationCategory,
  RiskLevel,
  ScamAnalysisResult,
  SuspiciousPhraseEvidence,
} from "@/types/scam";

const LIMITATION_REMINDER =
  "NILLU analyzes text descriptions only—it does not verify audio/voice authenticity or fetch links. Never rely solely on any automated score when sharing money or credentials.";

function mergeCategories(
  localCategories: DetectedCategoryDetail[],
  aiCategoryIds: ManipulationCategory[]
): DetectedCategoryDetail[] {
  const merged = [...localCategories];
  const existingIds = new Set(localCategories.map((c) => c.id));

  for (const catId of aiCategoryIds) {
    if (!existingIds.has(catId)) {
      existingIds.add(catId);
      const meta = CATEGORY_METADATA[catId];
      merged.push({
        id: catId,
        label: meta.label,
        severity: meta.defaultSeverity,
        description: meta.description,
      });
    }
  }

  return merged;
}

function mergeEvidencePhrases(
  rawMessage: string,
  localPhrases: SuspiciousPhraseEvidence[],
  aiPhrases: AiAnalysisPayload["suspiciousPhrases"]
): SuspiciousPhraseEvidence[] {
  const merged = [...localPhrases];
  const seen = new Set(localPhrases.map((p) => p.phrase.toLowerCase()));

  for (const candidate of aiPhrases) {
    const exactMatch = findExactSubstringInInput(rawMessage, candidate.phrase);
    if (!exactMatch) {
      continue;
    }

    const key = exactMatch.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push({
        phrase: exactMatch,
        category: candidate.category,
        reason: candidate.reason,
      });
    }
  }

  return merged.slice(0, 12);
}

function mergeRecommendedActions(
  primaryActions: string[],
  secondaryActions: string[]
): string[] {
  const result: string[] = [];
  const seen = new Set<string>();

  for (const action of [...primaryActions, ...secondaryActions]) {
    const cleaned = action.trim();
    const key = cleaned.toLowerCase();
    if (cleaned && !seen.has(key)) {
      seen.add(key);
      result.push(cleaned);
    }
  }

  return result.slice(0, 6);
}

/**
 * Combines local deterministic findings with AI contextual analysis while ensuring
 * the AI response can NEVER downgrade a critical or deterministic warning.
 */
export function mergeLocalAndAiResults(
  rawMessage: string,
  localResult: ScamAnalysisResult,
  aiPayload: AiAnalysisPayload
): ScamAnalysisResult {
  const aiRoundedScore = Math.min(100, Math.max(0, Math.round(aiPayload.riskScore)));
  let finalScore = aiRoundedScore;
  let finalRiskLevel: RiskLevel = classifyRiskLevel(finalScore);
  let aiDowngradePrevented = false;

  if (localResult.hasCriticalDeterministicSignal || localResult.riskLevel === "HIGH") {
    const deterministicFloor = localResult.hasCriticalDeterministicSignal
      ? Math.max(localResult.riskScore, 75)
      : localResult.riskScore;

    if (aiRoundedScore < deterministicFloor || aiPayload.riskLevel !== "HIGH") {
      aiDowngradePrevented = true;
    }

    finalScore = Math.max(deterministicFloor, aiRoundedScore);
    finalRiskLevel = "HIGH";
  } else if (localResult.riskLevel === "MEDIUM") {
    if (
      aiRoundedScore < localResult.riskScore ||
      aiPayload.riskLevel === "LOW_SIGNALS"
    ) {
      aiDowngradePrevented = true;
      finalScore = localResult.riskScore;
      finalRiskLevel = "MEDIUM";
    } else {
      finalScore = Math.max(localResult.riskScore, aiRoundedScore);
      finalRiskLevel = classifyRiskLevel(finalScore);
    }
  }

  const detectedCategories = mergeCategories(
    localResult.detectedCategories,
    aiPayload.detectedCategories
  );
  const suspiciousPhrases = mergeEvidencePhrases(
    rawMessage,
    localResult.suspiciousPhrases,
    aiPayload.suspiciousPhrases
  );

  // When a downgrade attempt was blocked, keep the deterministic warning narrative
  // at the forefront so an under-scored AI summary never softens urgent danger.
  const summary = aiDowngradePrevented
    ? localResult.summary
    : aiPayload.summary;
  const fraudsterGoal = aiDowngradePrevented
    ? localResult.fraudsterGoal
    : aiPayload.fraudsterGoal;
  const recommendedActions = aiDowngradePrevented
    ? mergeRecommendedActions(
        localResult.recommendedActions,
        aiPayload.recommendedActions
      )
    : mergeRecommendedActions(
        aiPayload.recommendedActions,
        localResult.recommendedActions
      );

  const downgradeNote = aiDowngradePrevented
    ? " Safety guardrail active: deterministic rules preserved this high-priority warning."
    : "";

  return {
    riskScore: finalScore,
    riskLevel: finalRiskLevel,
    riskLabel: getRiskLabel(finalRiskLevel),
    summary,
    detectedCategories,
    suspiciousPhrases,
    fraudsterGoal,
    recommendedActions,
    confidenceAndLimitations: `${aiPayload.confidenceNote} ${LIMITATION_REMINDER}${downgradeNote}`,
    analysisMode: "ai_hybrid",
    modeLabel: "AI + Local Hybrid Analysis",
    aiDowngradePrevented,
    urlWarnings: localResult.urlWarnings,
    isUrgentInterventionRecommended:
      finalRiskLevel === "HIGH" || localResult.hasCriticalDeterministicSignal,
    hasCriticalDeterministicSignal: localResult.hasCriticalDeterministicSignal,
    legitimateContextNote:
      finalRiskLevel === "LOW_SIGNALS"
        ? localResult.legitimateContextNote
        : undefined,
  };
}

export async function analyzeMessageWithHybridEngine(
  rawMessage: string,
  aiAnalyzer: GeminiAnalyzeFn = analyzeWithGemini
): Promise<ScamAnalysisResult> {
  const localResult = runLocalScamDetection(rawMessage);
  const aiOutcome = await aiAnalyzer(rawMessage);

  if (aiOutcome.status === "unconfigured") {
    return localResult;
  }

  if (aiOutcome.status === "failed") {
    return {
      ...localResult,
      analysisMode: "local_fallback",
      modeLabel: "Local Fallback (AI Service Unavailable)",
      aiUnavailableReason: aiOutcome.reason,
    };
  }

  return mergeLocalAndAiResults(rawMessage, localResult, aiOutcome.data);
}
