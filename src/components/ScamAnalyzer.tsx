"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Cpu,
  Eraser,
  Loader2,
  Lock,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import { AnalysisResultCard } from "@/components/AnalysisResultCard";
import { ScenarioPicker } from "@/components/ScenarioPicker";
import { SAMPLE_SCENARIOS } from "@/data/scenarios";
import { runLocalScamDetection } from "@/lib/detection/engine";
import { MAX_MESSAGE_LENGTH } from "@/lib/validation/schemas";
import type { ScamAnalysisResult, ScenarioSample } from "@/types/scam";

function isStaticPagesMode(): boolean {
  return process.env.NEXT_PUBLIC_STATIC_PAGES === "true";
}

interface ScamAnalyzerProps {
  initialAiConfigured: boolean;
}

export function ScamAnalyzer({ initialAiConfigured }: ScamAnalyzerProps) {
  const staticMode = isStaticPagesMode();
  const [message, setMessage] = useState("");
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const resultsAnchorRef = useRef<HTMLDivElement | null>(null);

  async function runAnalysis(rawInput: string) {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      setError(
        "Please paste a suspicious message or describe what someone told you during a call."
      );
      setResult(null);
      return;
    }

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      setError(
        `Your message is ${trimmed.length.toLocaleString()} characters. Please keep it under ${MAX_MESSAGE_LENGTH.toLocaleString()} characters.`
      );
      return;
    }

    if (staticMode) {
      setError(null);
      const localResult = runLocalScamDetection(trimmed);
      setResult({
        ...localResult,
        modeLabel: "Local Rule Engine (Static GitHub Pages Mode)",
      });
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => null)) as {
        result?: ScamAnalysisResult;
        error?: string;
      } | null;

      if (!response.ok || !payload?.result) {
        setError(
          payload?.error ||
            "Could not analyze this message right now. If someone is rushing you to pay, stop and open Emergency Help."
        );
        return;
      }

      setResult(payload.result);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      setError(
        "Network error while contacting the analyzer. If you feel pressured on a call, hang up immediately and open Emergency Help."
      );
    } finally {
      if (abortControllerRef.current === controller) {
        setIsAnalyzing(false);
      }
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runAnalysis(message);
  }

  function handleSelectScenario(scenario: ScenarioSample) {
    setMessage(scenario.message);
    setActiveScenarioId(scenario.id);
    void runAnalysis(scenario.message);

    const anchor = resultsAnchorRef.current;
    if (anchor && typeof anchor.scrollIntoView === "function") {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      anchor.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "nearest",
      });
    }
  }

  function handleClear() {
    abortControllerRef.current?.abort();
    setMessage("");
    setActiveScenarioId(null);
    setError(null);
    setResult(null);
    setIsAnalyzing(false);
  }

  return (
    <div>
      {/* Analyzer Form Card */}
      <section
        aria-labelledby="analyzer-heading"
        className="rounded-2xl border border-slate-700/90 bg-[#0e1a30]/95 p-5 shadow-2xl sm:p-7"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="analyzer-heading"
              className="text-xl font-extrabold text-white sm:text-2xl"
            >
              Scam &amp; Manipulation Analyzer
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Works for WhatsApp texts, SMS, emails, banking alerts, job offers,
              or notes from a phone call.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 self-start rounded-full border px-3.5 py-1.5 text-xs font-bold ${
              !staticMode && initialAiConfigured
                ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                : "border-sky-400/50 bg-sky-500/15 text-sky-200"
            }`}
          >
            {!staticMode && initialAiConfigured ? (
              <>
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AI + Local Engine Ready</span>
              </>
            ) : (
              <>
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {staticMode
                    ? "Local Rule Engine Active (Static Site)"
                    : "Local Rule Engine Active (No API Key)"}
                </span>
              </>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="scam-message-input"
              className="block text-base font-bold text-slate-100"
            >
              Paste the suspicious message or describe what the caller said
            </label>
            <textarea
              id="scam-message-input"
              name="message"
              rows={6}
              value={message}
              maxLength={MAX_MESSAGE_LENGTH + 200}
              onChange={(event) => {
                setMessage(event.target.value);
                if (activeScenarioId) {
                  setActiveScenarioId(null);
                }
                if (error) {
                  setError(null);
                }
              }}
              placeholder="Paste a suspicious message or describe what someone told you during a call..."
              className="mt-2.5 w-full rounded-xl border border-slate-600 bg-[#08101f] p-4 text-base leading-relaxed text-white placeholder:text-slate-400 focus:border-amber-400 sm:text-lg"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-amber-200">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Never type your real OTP, UPI PIN, password, or card CVV.
                </span>
              </span>
              <span>
                {message.length.toLocaleString()} /{" "}
                {MAX_MESSAGE_LENGTH.toLocaleString()} characters
              </span>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-400/70 bg-red-950/60 px-4 py-3 text-sm font-semibold text-red-100"
            >
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={isAnalyzing}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-base font-extrabold text-[#070f1d] shadow-md transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70 sm:text-lg"
            >
              {isAnalyzing ? (
                <>
                  <Loader2
                    className="h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Checking for Manipulation Signals...</span>
                </>
              ) : (
                <>
                  <SearchCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Analyze Message</span>
                </>
              )}
            </button>

            {message.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                disabled={isAnalyzing}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-5 py-3 text-base font-semibold text-slate-100 transition-colors hover:bg-slate-700 disabled:opacity-60"
              >
                <Eraser className="h-4 w-4" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Honest Privacy Notice */}
          <p className="rounded-xl border border-slate-700/70 bg-[#081223] px-4 py-3 text-xs leading-relaxed text-slate-300">
            <strong className="text-slate-100">Privacy Notice: </strong>
            {!staticMode && initialAiConfigured
              ? "NILLU does not store, log, or require accounts for your messages. When AI mode is active, your submitted text is sent over an encrypted server-side request to Google Gemini strictly for scam analysis; links inside your text are never opened or fetched."
              : staticMode
                ? "NILLU is running 100% locally inside your browser on static hosting (no backend server or external AI API is called). Your text never leaves your device, and pasted links are never opened."
                : "NILLU is currently running in Local Rule Engine mode because no Gemini API key is configured on the server. Your text stays on this server, is never saved or logged, and pasted links are never fetched."}
          </p>
        </form>
      </section>

      {/* Live Results Region */}
      <div ref={resultsAnchorRef} className="mt-7">
        {result && <AnalysisResultCard result={result} />}
      </div>

      {/* One-Click Demonstration Scenarios */}
      <ScenarioPicker
        scenarios={SAMPLE_SCENARIOS}
        activeScenarioId={activeScenarioId}
        disabled={isAnalyzing}
        onSelectScenario={handleSelectScenario}
      />
    </div>
  );
}
