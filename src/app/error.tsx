"use client";

import Link from "next/link";
import { RotateCcw, ShieldAlert } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <div className="rounded-2xl border border-red-400/60 bg-[#0e1a30] p-8 shadow-xl">
        <ShieldAlert
          className="mx-auto h-12 w-12 text-amber-300"
          aria-hidden="true"
        />
        <h1 className="mt-4 text-2xl font-extrabold text-white">
          Something Went Wrong
        </h1>
        <p className="mt-2 text-base text-slate-300">
          We could not display this section right now. If someone is pressuring
          you to send money or share an OTP, pause immediately and open
          Emergency Help.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-base font-extrabold text-[#070f1d] hover:bg-amber-300"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <Link
            href="/intervene"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-base font-bold text-white hover:bg-red-500"
          >
            <span>I May Be Getting Scammed</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
