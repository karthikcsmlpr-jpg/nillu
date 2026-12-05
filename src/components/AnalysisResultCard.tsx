import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Cpu,
  Info,
  Link2,
  OctagonAlert,
  Quote,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import type { RiskLevel, ScamAnalysisResult } from "@/types/scam";

interface AnalysisResultCardProps {
  result: ScamAnalysisResult;
}

const RISK_THEME: Record<
  RiskLevel,
  {
    border: string;
    bg: string;
    badge: string;
    bar: string;
    titleColor: string;
    Icon: typeof OctagonAlert;
  }
> = {
  HIGH: {
    border: "border-red-500/70",
    bg: "bg-red-950/35",
    badge: "border-red-400/70 bg-red-500/20 text-red-100",
    bar: "bg-red-500",
    titleColor: "text-red-200",
    Icon: OctagonAlert,
  },
  MEDIUM: {
    border: "border-amber-400/70",
    bg: "bg-amber-950/30",
    badge: "border-amber-300/70 bg-amber-500/20 text-amber-100",
    bar: "bg-amber-400",
    titleColor: "text-amber-200",
    Icon: AlertTriangle,
  },
  LOW_SIGNALS: {
    border: "border-sky-400/60",
    bg: "bg-slate-900/90",
    badge: "border-sky-300/60 bg-sky-500/15 text-sky-100",
    bar: "bg-sky-400",
    titleColor: "text-sky-200",
    Icon: Info,
  },
};

export function AnalysisResultCard({ result }: AnalysisResultCardProps) {
  const theme = RISK_THEME[result.riskLevel];
  const RiskIcon = theme.Icon;
  const isAiHybrid = result.analysisMode === "ai_hybrid";

  return (
    <section
      aria-live="polite"
      aria-atomic="true"
      aria-labelledby="analysis-result-heading"
      className={`rounded-2xl border-2 p-5 shadow-xl transition-all sm:p-7 ${theme.border} ${theme.bg}`}
    >
      {/* Header Row: Classification + Risk Score + Mode */}
      <div className="flex flex-col gap-4 border-b border-slate-700/70 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-extrabold tracking-wide ${theme.badge}`}
            >
              <RiskIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{result.riskLabel}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 bg-slate-800/90 px-3 py-1.5 text-xs font-semibold text-slate-200">
              {isAiHybrid ? (
                <Sparkles
                  className="h-3.5 w-3.5 text-amber-300"
                  aria-hidden="true"
                />
              ) : (
                <Cpu className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              )}
              <span>{result.modeLabel}</span>
            </span>

            {result.aiDowngradePrevented && (
              <span className="inline-flex items-center rounded-full border border-amber-400/60 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-200">
                Safety Guardrail Preserved Warning
              </span>
            )}
          </div>

          <h2
            id="analysis-result-heading"
            className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${theme.titleColor}`}
          >
            {result.riskLevel === "HIGH"
              ? "Warning: High Likelihood of Scam Manipulation"
              : result.riskLevel === "MEDIUM"
                ? "Caution: Suspicious Signals Detected"
                : "Low Manipulation Signals Detected"}
          </h2>
        </div>

        <div className="min-w-[165px] rounded-xl border border-slate-700/80 bg-[#081224] p-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Risk Score
            </span>
            <span className="text-2xl font-black text-white">
              {result.riskScore}
              <span className="text-sm font-semibold text-slate-400">/100</span>
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Scam risk score out of 100"
            aria-valuenow={result.riskScore}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-800"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
              style={{ width: `${Math.max(4, result.riskScore)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Urgent Interruption Banner for High / Critical Threats */}
      {result.isUrgentInterventionRecommended && (
        <div
          role="alert"
          className="mt-5 flex flex-col gap-4 rounded-xl border-2 border-red-400 bg-red-600/20 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-7 w-7 shrink-0 text-red-300"
              aria-hidden="true"
            />
            <div>
              <p className="text-lg font-extrabold text-white">
                STOP. Do not transfer money or share any code right now.
              </p>
              <p className="mt-1 text-sm text-red-100">
                If someone is pressuring you on a live call or chat, open
                NILLU&apos;s step-by-step emergency helper immediately.
              </p>
            </div>
          </div>
          <Link
            href="/intervene"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-base font-extrabold text-white shadow-md transition-colors hover:bg-red-400"
          >
            <span>I May Be Getting Scammed</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* Clear Explanation + Fraudster Goal */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-700/80 bg-[#0b162c] p-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
            What This Result Means
          </h3>
          <p className="mt-2 text-base leading-relaxed text-slate-100">
            {result.summary}
          </p>
        </div>

        <div className="rounded-xl border border-slate-700/80 bg-[#0b162c] p-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
            What They Are Trying to Make You Do
          </h3>
          <p className="mt-2 text-base leading-relaxed text-slate-100">
            {result.fraudsterGoal}
          </p>
        </div>
      </div>

      {/* Immediate Recommended Actions */}
      <div className="mt-6 rounded-xl border border-amber-400/40 bg-[#0d1b34] p-5">
        <h3 className="text-base font-extrabold text-amber-300 sm:text-lg">
          What You Should Do Right Now
        </h3>
        <ol className="mt-3 space-y-3">
          {result.recommendedActions.map((action, idx) => (
            <li
              key={action}
              className="flex items-start gap-3 text-base text-slate-100"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-[#070f1d]">
                {idx + 1}
              </span>
              <span>{action}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Detected Manipulation Categories */}
      {result.detectedCategories.length > 0 && (
        <div className="mt-6">
          <h3 className="text-base font-extrabold text-white sm:text-lg">
            Detected Manipulation Tactics ({result.detectedCategories.length})
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {result.detectedCategories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-slate-700/90 bg-[#0b162c] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">{cat.label}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold uppercase ${
                      cat.severity === "critical"
                        ? "bg-red-500/25 text-red-200"
                        : cat.severity === "high"
                          ? "bg-amber-500/25 text-amber-200"
                          : "bg-slate-700 text-slate-200"
                    }`}
                  >
                    {cat.severity}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-300">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specific Suspicious Phrases Extracted From Input */}
      {result.suspiciousPhrases.length > 0 && (
        <div className="mt-6">
          <h3 className="text-base font-extrabold text-white sm:text-lg">
            Suspicious Phrases Found in Your Text
          </h3>
          <ul className="mt-3 space-y-3">
            {result.suspiciousPhrases.map((evidence) => (
              <li
                key={`${evidence.category}-${evidence.phrase}`}
                className="rounded-xl border border-slate-700/80 bg-[#091326] p-4"
              >
                <div className="flex items-start gap-2.5">
                  <Quote
                    className="mt-1 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <span className="rounded bg-amber-400/15 px-2 py-0.5 font-semibold text-amber-200">
                    &ldquo;{evidence.phrase}&rdquo;
                  </span>
                </div>
                <p className="mt-2 pl-6 text-sm text-slate-200">
                  <strong className="text-slate-100">Why it is risky: </strong>
                  {evidence.reason}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Local URL Safety Checks */}
      {result.urlWarnings.length > 0 && (
        <div className="mt-6 rounded-xl border border-amber-500/50 bg-amber-950/20 p-4">
          <div className="flex items-center gap-2 font-bold text-amber-200">
            <Link2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h3>Suspicious Links Inspected Safely Without Opening</h3>
          </div>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-200">
            {result.urlWarnings.map((item) => (
              <li key={item.url} className="break-all">
                <code className="rounded bg-slate-900 px-1.5 py-0.5 text-amber-300">
                  {item.url}
                </code>{" "}
                — {item.reason}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Confidence, AI Status & Limitations */}
      <div className="mt-6 rounded-xl border border-slate-700/70 bg-[#070f1d]/80 p-4 text-sm text-slate-300">
        <p className="font-semibold text-slate-100">
          Confidence &amp; Important Limitations
        </p>
        <p className="mt-1 leading-relaxed">{result.confidenceAndLimitations}</p>
        {result.aiUnavailableReason && (
          <p className="mt-2 text-xs text-amber-200">
            Note on AI mode: {result.aiUnavailableReason} NILLU automatically
            used its deterministic local engine so your check could finish
            safely.
          </p>
        )}
      </div>
    </section>
  );
}
