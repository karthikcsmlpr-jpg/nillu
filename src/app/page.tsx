import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HelpCircle,
  PauseCircle,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { ScamAnalyzer } from "@/components/ScamAnalyzer";
import { isGeminiConfigured } from "@/lib/ai/geminiAnalyzer";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const aiConfigured = isGeminiConfigured();

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10">
      {/* Calm, High-Trust Hero Section */}
      <section className="mb-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0f1d38] via-[#0b152a] to-[#08101f] p-6 shadow-xl sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <PauseCircle className="h-4 w-4" aria-hidden="true" />
              <span>NILLU means &ldquo;Stop.&rdquo; — No Account Needed</span>
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Pause Before You Pay.
            </h1>

            <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
              Scammers use fake police threats, urgent countdowns, and secrecy
              to rush you before you can think. Paste any suspicious message or
              call notes below to see the hidden manipulation tactics and what
              to do next.
            </p>

            <p className="mt-3 text-sm font-bold tracking-wide text-amber-300">
              Detect the manipulation. Explain the danger. Interrupt the action.
              Protect the person.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 rounded-2xl border border-red-400/50 bg-red-950/35 p-5 lg:max-w-xs">
            <p className="text-sm font-extrabold text-red-100">
              Pressured on a phone or video call right now?
            </p>
            <p className="text-xs leading-relaxed text-red-200">
              Do not stay on the line or transfer money. Open calm, step-by-step
              protection immediately.
            </p>
            <Link
              href="/intervene"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-extrabold text-white shadow-md transition-colors hover:bg-red-400 sm:text-base"
            >
              <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Open Emergency Help</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Analyzer + Results + 8 One-Click Scenarios */}
      <ScamAnalyzer initialAiConfigured={aiConfigured} />

      {/* Clean Next-Step Cards for Education and Transparency */}
      <section
        aria-label="Additional safety resources"
        className="mt-12 grid gap-5 md:grid-cols-2"
      >
        <Link
          href="/learn"
          className="group flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-[#0e1a30] p-6 transition-colors hover:border-amber-400/60 hover:bg-[#13223f]"
        >
          <div>
            <div className="flex items-center gap-2 text-amber-300">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-wider">
                Scam Education
              </span>
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-white group-hover:text-amber-200">
              Learn the Tricks Scammers Use
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Short, clear guides covering digital arrest, fake KYC alerts,
              courier traps, AI voice scams, and upfront job fees.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-300">
            <span>Read Simple Guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>

        <Link
          href="/about"
          className="group flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-[#0e1a30] p-6 transition-colors hover:border-amber-400/60 hover:bg-[#13223f]"
        >
          <div>
            <div className="flex items-center gap-2 text-sky-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-wider">
                Transparency &amp; Privacy
              </span>
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-white group-hover:text-amber-200">
              How NILLU Works Safely
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              See how our local rule engine and optional Gemini AI protect your
              privacy without accounts, message logs, or unsafe link fetching.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-300">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>Explore How It Works</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </section>
    </div>
  );
}
