import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  HeartHandshake,
  PhoneCall,
  ShieldAlert,
} from "lucide-react";
import { InterventionChecklist } from "@/components/InterventionChecklist";

export const metadata: Metadata = {
  title: "Emergency Help — I May Be Getting Scammed | NILLU",
  description:
    "Immediate step-by-step safety assistant for anyone currently pressured or frightened by a suspected scam.",
};

export default function IntervenePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Giant High-Contrast Interruption Banner */}
      <section
        role="alert"
        aria-labelledby="emergency-stop-heading"
        className="rounded-3xl border-2 border-red-400 bg-gradient-to-br from-red-950/90 via-[#1f0e1c] to-[#0e1a30] p-6 shadow-2xl sm:p-9"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-red-500/25 text-red-300 ring-2 ring-red-400/50">
            <ShieldAlert className="h-9 w-9" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-widest text-amber-300">
              Emergency Interruption Mode
            </p>
            <h1
              id="emergency-stop-heading"
              className="mt-1 text-3xl font-black tracking-tight text-white sm:text-4xl"
            >
              STOP. YOU DO NOT NEED TO ACT RIGHT NOW.
            </h1>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300/40 bg-[#08101f]/80 p-4 sm:p-5">
          <HeartHandshake
            className="mt-0.5 h-6 w-6 shrink-0 text-amber-300"
            aria-hidden="true"
          />
          <p className="text-base leading-relaxed text-slate-100 sm:text-lg">
            <strong className="text-white">You are not at fault.</strong>{" "}
            Professional fraudsters use fear, fake police badges, and urgent
            deadlines to make smart people panic. Do not feel ashamed or afraid
            to ask family for help—if anything happened, acting calmly and
            quickly right now is the best protection.
          </p>
        </div>

        {/* Immediate Action Links */}
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="tel:1930"
            className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl bg-amber-400 px-6 py-3 text-base font-black text-[#070f1d] shadow-lg transition-colors hover:bg-amber-300 sm:text-lg"
          >
            <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Call Cybercrime Helpline: 1930</span>
          </a>

          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-slate-400/70 bg-slate-900 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-slate-800 sm:text-lg"
          >
            <span>Report at cybercrime.gov.in</span>
            <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Step-by-Step Calming Checklist */}
      <div className="mt-8">
        <InterventionChecklist />
      </div>

      {/* Reassuring Footer Action */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-700/80 bg-[#0e1a30] p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-extrabold text-white">
            Want to check the message or call script?
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Once you have hung up and paused, paste what they told you into the
            NILLU Analyzer to see the exact tactics used.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl border border-amber-400/60 bg-amber-500/15 px-5 py-3 text-base font-bold text-amber-200 transition-colors hover:bg-amber-500/25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Scam Analyzer</span>
        </Link>
      </div>
    </div>
  );
}
