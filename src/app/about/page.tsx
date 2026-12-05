import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  EyeOff,
  Lock,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How NILLU Works & Privacy Commitments | NILLU",
  description:
    "Understand how NILLU combines deterministic safety rules with Google Gemini AI while protecting your privacy and never storing your messages.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="rounded-2xl border border-slate-700/90 bg-[#0e1a30] p-6 sm:p-9">
        <p className="text-sm font-bold uppercase tracking-wider text-amber-300">
          About NILLU — Meaning: &ldquo;Stop.&rdquo;
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
          How NILLU Protects You Before Money Is Lost
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
          Scammers succeed by pushing people into panic—using fake police
          threats, countdown timers, secrecy, or urgent family stories so you act
          before thinking. NILLU is built to interrupt that moment with clear,
          evidence-backed guidance.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "1. Detect",
              text: "Spots psychological manipulation, urgency, secrecy, and credential requests.",
            },
            {
              step: "2. Explain",
              text: "Quotes exact suspicious phrases from your message in plain English.",
            },
            {
              step: "3. Interrupt",
              text: "Guides panicked users with step-by-step Pause, Verify, and Protect actions.",
            },
            {
              step: "4. Protect",
              text: "Connects directly to official helplines like 1930 and cybercrime.gov.in.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-700/80 bg-[#08101f] p-4"
            >
              <p className="text-base font-extrabold text-amber-300">
                {item.step}
              </p>
              <p className="mt-1 text-sm text-slate-200">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dual-Layer Engine */}
      <section className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-700/90 bg-[#0e1a30] p-6">
          <div className="flex items-center gap-2.5 text-lg font-extrabold text-white">
            <Cpu className="h-6 w-6 text-sky-300" aria-hidden="true" />
            <h2>Layer 1: Deterministic Local Rule Engine</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            Every submitted message is first checked locally by deterministic
            rules and a safe URL structure inspector. This catches critical
            signals—such as &ldquo;digital arrest&rdquo; scripts, OTP or PIN
            requests, remote screen-sharing apps like AnyDesk, and brand-spoofed
            domains—even when external AI services are offline or unconfigured.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700/90 bg-[#0e1a30] p-6">
          <div className="flex items-center gap-2.5 text-lg font-extrabold text-white">
            <Sparkles className="h-6 w-6 text-amber-300" aria-hidden="true" />
            <h2>Layer 2: Contextual AI + Safety Guardrail</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            When Google Gemini is configured on the server, NILLU runs a
            structured contextual review to explain nuanced persuasion tactics
            in simple English. Submitted text is treated strictly as untrusted
            evidence, validated with Zod schemas, and never permitted to
            downgrade a critical local warning.
          </p>
        </div>
      </section>

      {/* Privacy & Security */}
      <section className="mt-8 rounded-2xl border border-slate-700/90 bg-[#0e1a30] p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-xl font-extrabold text-white">
          <Lock className="h-6 w-6 text-amber-300" aria-hidden="true" />
          <h2>Privacy &amp; Security Commitments</h2>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-slate-700/80 bg-[#08101f] p-4">
            <EyeOff
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-bold text-white">No Accounts &amp; No Storage</h3>
              <p className="mt-1 text-sm text-slate-300">
                NILLU requires no sign-up and has no database. Messages you paste
                are not logged or retained after your analysis completes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-slate-700/80 bg-[#08101f] p-4">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-bold text-white">Links Are Never Opened</h3>
              <p className="mt-1 text-sm text-slate-300">
                Suspicious URLs pasted into the analyzer are inspected purely by
                text parsing. Our server never visits or fetches user-supplied
                links.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Limitations */}
      <section className="mt-8 rounded-2xl border border-amber-400/50 bg-amber-950/20 p-6">
        <div className="flex items-center gap-2.5 text-lg font-extrabold text-amber-200">
          <TriangleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2>Important Limitations to Remember</h2>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-200 sm:text-base">
          <li>
            NILLU inspects written text and descriptions of phone calls. It
            cannot listen to audio or verify whether a voice recording is
            AI-generated.
          </li>
          <li>
            NILLU never declares any message &ldquo;100% safe.&rdquo; Even if no
            scam signals are found, always verify unexpected money or account
            requests through an official phone number or saved family contact.
          </li>
          <li>
            Never paste your own real OTPs, UPI PINs, bank passwords, or card
            CVVs into any website—including this analyzer.
          </li>
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-base font-extrabold text-[#070f1d] hover:bg-amber-300"
        >
          <span>Open Scam Analyzer</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/learn"
          className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-6 py-3 text-base font-bold text-white hover:bg-slate-700"
        >
          <span>Learn the Tricks Scammers Use</span>
        </Link>
      </div>
    </div>
  );
}
