import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <div className="rounded-2xl border border-slate-700 bg-[#0e1a30] p-8 shadow-xl">
        <p className="text-sm font-extrabold uppercase tracking-wider text-amber-300">
          Page Not Found
        </p>
        <h1 className="mt-2 text-3xl font-black text-white">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-3 text-base text-slate-300">
          Return to the Scam Analyzer to inspect a suspicious message, or open
          Emergency Help right away if you need immediate guidance.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-base font-extrabold text-[#070f1d] hover:bg-amber-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Go to Scam Analyzer</span>
          </Link>

          <Link
            href="/intervene"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-base font-bold text-white hover:bg-red-500"
          >
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <span>I May Be Getting Scammed</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
