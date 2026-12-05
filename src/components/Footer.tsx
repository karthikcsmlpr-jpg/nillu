import Link from "next/link";
import { PhoneCall, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/90 bg-[#060c18]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <ShieldCheck className="h-5 w-5 text-amber-400" aria-hidden="true" />
              <span>NILLU — Pause Before You Pay.</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              Detect the manipulation. Explain the danger. Interrupt the action.
              Protect the person.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300">
              Quick Navigation
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li>
                <Link href="/" className="hover:text-amber-300 hover:underline">
                  Analyze a Suspicious Message
                </Link>
              </li>
              <li>
                <Link
                  href="/intervene"
                  className="hover:text-amber-300 hover:underline"
                >
                  Emergency Help: I May Be Getting Scammed
                </Link>
              </li>
              <li>
                <Link href="/learn" className="hover:text-amber-300 hover:underline">
                  Learn the Tricks Scammers Use
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-300 hover:underline">
                  How NILLU Works &amp; Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300">
              Official Fraud Helplines (India)
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              If financial fraud has occurred, act fast without feeling ashamed:
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href="tel:1930"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-amber-400/50 bg-amber-500/10 px-3.5 py-2 text-sm font-bold text-amber-200 hover:bg-amber-500/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call 1930</span>
              </a>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-slate-600 bg-slate-800/80 px-3.5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
              >
                cybercrime.gov.in
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-xs text-slate-400">
          NILLU never asks for your OTP, UPI PIN, password, or bank card CVV.
          Submitted messages are not saved or logged. Automated analysis assists
          your judgment and does not guarantee complete safety.
        </div>
      </div>
    </footer>
  );
}
