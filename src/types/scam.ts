export type ManipulationCategory =
  | "authority_impersonation"
  | "urgency_pressure"
  | "fear_intimidation"
  | "secrecy_isolation"
  | "financial_credential_theft"
  | "remote_access_manipulation"
  | "family_emergency_impersonation"
  | "deceptive_offers_and_links";

export type RiskLevel = "HIGH" | "MEDIUM" | "LOW_SIGNALS";

export type CategorySeverity = "critical" | "high" | "medium" | "low";

export type AnalysisMode = "ai_hybrid" | "local_only" | "local_fallback";

export interface DetectedCategoryDetail {
  id: ManipulationCategory;
  label: string;
  severity: CategorySeverity;
  description: string;
}

export interface SuspiciousPhraseEvidence {
  phrase: string;
  category: ManipulationCategory;
  reason: string;
}

export interface UrlSafetyNotice {
  url: string;
  reason: string;
  severity: "high" | "medium";
}

export interface ScamAnalysisResult {
  riskScore: number;
  riskLevel: RiskLevel;
  riskLabel: string;
  summary: string;
  detectedCategories: DetectedCategoryDetail[];
  suspiciousPhrases: SuspiciousPhraseEvidence[];
  fraudsterGoal: string;
  recommendedActions: string[];
  confidenceAndLimitations: string;
  analysisMode: AnalysisMode;
  modeLabel: string;
  aiUnavailableReason?: string;
  aiDowngradePrevented: boolean;
  urlWarnings: UrlSafetyNotice[];
  isUrgentInterventionRecommended: boolean;
  hasCriticalDeterministicSignal: boolean;
  legitimateContextNote?: string;
}

export interface ScenarioSample {
  id: string;
  title: string;
  channel: string;
  categoryTag: string;
  expectedTone: "scam" | "legitimate";
  shortDescription: string;
  message: string;
}

export interface EducationCardData {
  id: string;
  title: string;
  category: ManipulationCategory;
  badgeText: string;
  whatScammerSays: string;
  whyPeopleFallForIt: string;
  whatToDoInstead: string;
}
