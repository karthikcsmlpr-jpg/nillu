import { CheckCircle2, MessageSquareWarning } from "lucide-react";
import type { ScenarioSample } from "@/types/scam";

interface ScenarioPickerProps {
  scenarios: ScenarioSample[];
  activeScenarioId: string | null;
  disabled: boolean;
  onSelectScenario: (scenario: ScenarioSample) => void;
}

export function ScenarioPicker({
  scenarios,
  activeScenarioId,
  disabled,
  onSelectScenario,
}: ScenarioPickerProps) {
  return (
    <section aria-labelledby="sample-scenarios-heading" className="mt-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="sample-scenarios-heading"
            className="text-xl font-extrabold text-white sm:text-2xl"
          >
            Try a Real-World Example (One Click)
          </h2>
          <p className="mt-1 text-sm text-slate-300 sm:text-base">
            Select any scenario below to load it and run a live analysis right
            away—including both common scams and a legitimate bank alert.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {scenarios.map((scenario) => {
          const isSelected = activeScenarioId === scenario.id;
          const isLegitimate = scenario.expectedTone === "legitimate";

          return (
            <button
              key={scenario.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectScenario(scenario)}
              aria-pressed={isSelected}
              className={`group flex h-full flex-col justify-between rounded-xl border p-4 text-left transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
                isSelected
                  ? "border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/50"
                  : "border-slate-700/90 bg-[#0e1a30] hover:border-amber-400/60 hover:bg-[#13223f]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300">
                    {scenario.channel}
                  </span>
                  {isLegitimate ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2 py-0.5 text-[11px] font-bold text-sky-200">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Neutral</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-200">
                      <MessageSquareWarning
                        className="h-3 w-3"
                        aria-hidden="true"
                      />
                      <span>Scam</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-base font-bold text-white group-hover:text-amber-200">
                  {scenario.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {scenario.shortDescription}
                </p>
              </div>

              <span className="mt-3 inline-block text-xs font-bold text-amber-300">
                {isSelected ? "Loaded & Analyzed" : "Load & Analyze →"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
