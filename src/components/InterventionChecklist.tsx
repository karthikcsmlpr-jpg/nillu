"use client";

import { useState } from "react";
import { CheckSquare, PauseCircle, PhoneCall, ShieldCheck, Square } from "lucide-react";

interface InterventionStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  Icon: typeof PauseCircle;
  accentClass: string;
  items: { id: string; text: string }[];
}

const INTERVENTION_STEPS: InterventionStep[] = [
  {
    stepNumber: 1,
    title: "STEP 1: PAUSE",
    subtitle: "Stop all actions right now and create breathing room.",
    Icon: PauseCircle,
    accentClass: "border-red-400/60 bg-red-950/30",
    items: [
      { id: "pause-1", text: "Stop the conversation." },
      { id: "pause-2", text: "Do not transfer money." },
      { id: "pause-3", text: "Do not share OTPs, PINs or passwords." },
      {
        id: "pause-4",
        text: "Do not install applications requested by the caller.",
      },
    ],
  },
  {
    stepNumber: 2,
    title: "STEP 2: VERIFY",
    subtitle: "Check the claim independently using numbers you trust.",
    Icon: PhoneCall,
    accentClass: "border-amber-400/60 bg-amber-950/25",
    items: [
      { id: "verify-1", text: "End suspicious calls." },
      {
        id: "verify-2",
        text: "Contact the institution through independently obtained official contact details.",
      },
      {
        id: "verify-3",
        text: "Call your family member using a previously saved number.",
      },
      {
        id: "verify-4",
        text: "Do not rely on contact details supplied by the suspicious sender.",
      },
    ],
  },
  {
    stepNumber: 3,
    title: "STEP 3: PROTECT",
    subtitle: "Lock down accounts and report quickly if anything was shared.",
    Icon: ShieldCheck,
    accentClass: "border-sky-400/60 bg-sky-950/25",
    items: [
      {
        id: "protect-1",
        text: "Contact your bank immediately if financial details were shared.",
      },
      {
        id: "protect-2",
        text: "Contact the national cybercrime helpline at 1930 if financial cyber fraud has occurred.",
      },
      {
        id: "protect-3",
        text: "Visit https://cybercrime.gov.in to report cybercrime.",
      },
    ],
  },
];

export function InterventionChecklist() {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());

  function toggleItem(id: string) {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="space-y-6">
      {INTERVENTION_STEPS.map((step) => {
        const StepIcon = step.Icon;
        return (
          <section
            key={step.stepNumber}
            aria-labelledby={`step-${step.stepNumber}-title`}
            className={`rounded-2xl border-2 p-5 shadow-lg sm:p-7 ${step.accentClass}`}
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                <StepIcon className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id={`step-${step.stepNumber}-title`}
                  className="text-xl font-black tracking-tight text-white sm:text-2xl"
                >
                  {step.title}
                </h2>
                <p className="mt-1 text-sm text-slate-200 sm:text-base">
                  {step.subtitle}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {step.items.map((item) => {
                const isChecked = checkedIds.has(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleItem(item.id)}
                      className={`flex min-h-12 w-full items-start gap-3.5 rounded-xl border p-4 text-left text-base font-semibold transition-colors sm:text-lg ${
                        isChecked
                          ? "border-amber-300/60 bg-amber-500/15 text-amber-100"
                          : "border-slate-700/80 bg-[#08101f]/90 text-white hover:border-slate-500"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare
                          className="mt-0.5 h-6 w-6 shrink-0 text-amber-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="mt-0.5 h-6 w-6 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                      <span className={isChecked ? "line-through opacity-85" : ""}>
                        {item.text}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
