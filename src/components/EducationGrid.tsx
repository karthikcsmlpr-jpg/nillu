"use client";

import { useState } from "react";
import { CheckCircle2, Eye, MessageSquareWarning } from "lucide-react";
import type { EducationCardData, ManipulationCategory } from "@/types/scam";

interface EducationGridProps {
  cards: EducationCardData[];
}

type FilterOption = {
  id: string;
  label: string;
  categories: ManipulationCategory[] | null;
};

const FILTERS: FilterOption[] = [
  { id: "all", label: "All Scam Tricks", categories: null },
  {
    id: "authority-fear",
    label: "Fear & Fake Authority",
    categories: ["fear_intimidation", "authority_impersonation"],
  },
  {
    id: "money-urgency",
    label: "OTPs, KYC & Urgency",
    categories: ["financial_credential_theft", "urgency_pressure"],
  },
  {
    id: "family-jobs",
    label: "AI Voice, Jobs & Secrecy",
    categories: [
      "family_emergency_impersonation",
      "deceptive_offers_and_links",
      "secrecy_isolation",
    ],
  },
];

export function EducationGrid({ cards }: EducationGridProps) {
  const [activeFilterId, setActiveFilterId] = useState("all");

  const activeFilter =
    FILTERS.find((f) => f.id === activeFilterId) ?? FILTERS[0];
  const visibleCards = activeFilter?.categories
    ? cards.filter((card) => activeFilter.categories?.includes(card.category))
    : cards;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter scam education topics"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const isSelected = filter.id === activeFilterId;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveFilterId(filter.id)}
              className={`min-h-11 rounded-xl px-4 py-2 text-sm font-bold transition-colors sm:text-base ${
                isSelected
                  ? "bg-amber-400 text-[#070f1d]"
                  : "border border-slate-700 bg-[#0e1a30] text-slate-200 hover:border-amber-400/50 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {visibleCards.map((card) => (
          <article
            key={card.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-700/90 bg-[#0e1a30] p-6 shadow-lg"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200">
                  {card.badgeText}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-extrabold text-white">
                {card.title}
              </h2>

              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-red-400/30 bg-red-950/25 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-200">
                    <MessageSquareWarning
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>What the scammer says</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-100 sm:text-base">
                    {card.whatScammerSays}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-700/80 bg-[#081223] p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Why people fall for it</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {card.whyPeopleFallForIt}
                  </p>
                </div>

                <div className="rounded-xl border border-sky-400/30 bg-sky-950/20 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-200">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>What to do instead</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-100 sm:text-base">
                    {card.whatToDoInstead}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
