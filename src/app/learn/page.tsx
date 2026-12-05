import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldAlert } from "lucide-react";
import { EducationGrid } from "@/components/EducationGrid";
import { SCAM_EDUCATION_CARDS } from "@/data/education";

export const metadata: Metadata = {
  title: "Learn the Tricks Scammers Use | NILLU",
  description:
    "Plain-English guides showing how digital arrest, fake KYC, courier, OTP theft, AI voice, and job scams manipulate victims and how to stay safe.",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="rounded-2xl border border-slate-700/90 bg-[#0e1a30] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-300">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Scam Awareness Library</span>
        </div>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
          Learn the Tricks Scammers Use
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
          Once you recognize the script scammers follow—panic, fake authority,
          countdowns, and secrecy—it becomes much easier to pause and protect
          your savings.
        </p>
      </section>

      <div className="mt-8">
        <EducationGrid cards={SCAM_EDUCATION_CARDS} />
      </div>

      <section className="mt-10 flex flex-col gap-4 rounded-2xl border border-amber-400/40 bg-[#0e1a30] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            Received something that sounds like one of these?
          </h2>
          <p className="mt-1 text-sm text-slate-300 sm:text-base">
            Paste it into the analyzer to inspect exact warning phrases, or open
            Emergency Help if you are currently on a call.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-base font-extrabold text-[#070f1d] hover:bg-amber-300"
          >
            <span>Analyze a Message</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/intervene"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-red-400/70 bg-red-600/85 px-5 py-3 text-base font-bold text-white hover:bg-red-500"
          >
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <span>Emergency Help</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
