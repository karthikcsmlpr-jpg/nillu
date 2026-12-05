import { NextResponse } from "next/server";
import { analyzeMessageWithHybridEngine } from "@/lib/ai/analyzeScam";
import { isGeminiConfigured } from "@/lib/ai/geminiAnalyzer";
import {
  checkRateLimit,
  parseBoundedJsonBody,
} from "@/lib/security/requestGuard";
import {
  AnalyzeRequestSchema,
  MAX_MESSAGE_LENGTH,
} from "@/lib/validation/schemas";

export const runtime = "nodejs";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
};

export async function GET() {
  return NextResponse.json(
    {
      aiConfigured: isGeminiConfigured(),
      maxCharacters: MAX_MESSAGE_LENGTH,
    },
    { headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  try {
    const rateCheck = checkRateLimit(request);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many analysis requests in a short time. Please pause for a moment and try again.",
        },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            "Retry-After": String(rateCheck.retryAfterSeconds),
          },
        }
      );
    }

    const bodyResult = await parseBoundedJsonBody(request);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { error: bodyResult.error },
        { status: bodyResult.status, headers: NO_STORE_HEADERS }
      );
    }

    const parsed = AnalyzeRequestSchema.safeParse(bodyResult.data);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message;
      return NextResponse.json(
        {
          error:
            firstIssue ||
            "Please paste a valid message to analyze (up to 5,000 characters).",
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const result = await analyzeMessageWithHybridEngine(parsed.data.message);
    return NextResponse.json({ result }, { headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to complete analysis right now. Please pause before taking any financial action.",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
