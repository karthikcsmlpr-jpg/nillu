import { z } from "zod";
import type { ManipulationCategory } from "@/types/scam";

export const MAX_MESSAGE_LENGTH = 5000;
export const MAX_REQUEST_BYTES = 16 * 1024;

export const MANIPULATION_CATEGORIES: [
  ManipulationCategory,
  ...ManipulationCategory[],
] = [
  "authority_impersonation",
  "urgency_pressure",
  "fear_intimidation",
  "secrecy_isolation",
  "financial_credential_theft",
  "remote_access_manipulation",
  "family_emergency_impersonation",
  "deceptive_offers_and_links",
];

export const ManipulationCategorySchema = z.enum(MANIPULATION_CATEGORIES);

export const RiskLevelSchema = z.enum(["HIGH", "MEDIUM", "LOW_SIGNALS"]);

export const AnalyzeRequestSchema = z.object({
  message: z
    .string({ error: "Please provide a message to analyze." })
    .trim()
    .min(
      1,
      "Please paste a suspicious message or describe what someone told you during a call."
    )
    .max(
      MAX_MESSAGE_LENGTH,
      `Please keep the message to ${MAX_MESSAGE_LENGTH} characters or fewer.`
    ),
});

export const AiSuspiciousPhraseSchema = z.object({
  phrase: z.string().trim().min(1).max(280),
  category: ManipulationCategorySchema,
  reason: z.string().trim().min(5).max(400),
});

export const AiAnalysisResponseSchema = z.object({
  riskScore: z.number().min(0).max(100),
  riskLevel: RiskLevelSchema,
  summary: z.string().trim().min(10).max(800),
  detectedCategories: z.array(ManipulationCategorySchema).max(8),
  suspiciousPhrases: z.array(AiSuspiciousPhraseSchema).max(10),
  fraudsterGoal: z.string().trim().min(5).max(400),
  recommendedActions: z.array(z.string().trim().min(5).max(320)).min(1).max(6),
  confidenceNote: z.string().trim().min(5).max(400),
});

export type AiAnalysisPayload = z.infer<typeof AiAnalysisResponseSchema>;

/**
 * Verifies that an AI-quoted phrase genuinely appears inside the user's input.
 * Returns the exact verbatim slice from the original text, or null if fabricated.
 */
export function findExactSubstringInInput(
  input: string,
  candidatePhrase: string
): string | null {
  const cleaned = candidatePhrase.trim().replace(/^["']+|["']+$/g, "");
  if (!cleaned) {
    return null;
  }

  const index = input.toLowerCase().indexOf(cleaned.toLowerCase());
  if (index === -1) {
    return null;
  }

  return input.slice(index, index + cleaned.length);
}
