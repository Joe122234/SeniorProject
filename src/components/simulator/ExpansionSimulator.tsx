"use client";

import { useState } from "react";
import {
  expansionSteps,
  type ExpansionStep,
} from "@/data/scenarios/expansion";
import { cn } from "@/lib/utils";

export default function ExpansionSimulator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [expandedCountries, setExpandedCountries] = useState<ExpansionStep[]>([expansionSteps[0]]);

  const handleExpand = () => {
    if (currentStep < expansionSteps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setExpandedCountries([...expandedCountries, expansionSteps[next]]);
    }
  };

  const step = expansionSteps[currentStep];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        ASEAN Expansion Simulator
      </h1>
      <p className="mt-2 text-sm text-muted">
        Your company is based in Thailand. Expand into other ASEAN markets and see
        the complexity grow.
      </p>

      {/* Current state */}
      <div className="mt-8 border border-border p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Current Market
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-ink">
          {step.flag} {step.country}
        </h2>
        <div className="mt-3">
          <p className="text-xs text-muted">Cumulative Regulatory Complexity</p>
          <div className="mt-1 h-3 w-full bg-surface">
            <div
              className="h-full bg-accent transition-all"
              style={{ width: `${step.cumulativeComplexity}%` }}
            />
          </div>
          <p className="mt-0.5 text-xs font-semibold text-ink">{step.cumulativeComplexity}/100</p>
        </div>
      </div>

      {/* Country tree */}
      <div className="mt-6 flex flex-wrap gap-2">
        {expandedCountries.map((s, i) => (
          <div key={s.countryCode} className="flex items-center gap-2">
            <div className={cn(
              "border px-3 py-1.5 text-xs font-semibold",
              i === currentStep ? "border-ink bg-ink text-bg" : "border-border text-ink"
            )}>
              {s.flag} {s.country}
            </div>
            {i < expandedCountries.length - 1 && <span className="text-muted">→</span>}
          </div>
        ))}
      </div>

      {/* New considerations */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="border border-border p-5">
          <h3 className="text-sm font-semibold text-ink">New Considerations</h3>
          <ul className="mt-2 space-y-1">
            {step.newConsiderations.map((c, i) => (
              <li key={i} className="text-xs text-muted">• {c}</li>
            ))}
          </ul>
        </div>
        <div className="border border-border p-5">
          <h3 className="text-sm font-semibold text-ink">Regulatory Differences</h3>
          <ul className="mt-2 space-y-1">
            {step.regulatoryDifferences.map((d, i) => (
              <li key={i} className="text-xs text-muted">• {d}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Expand button */}
      {currentStep < expansionSteps.length - 1 && (
        <div className="mt-8">
          <button
            onClick={handleExpand}
            className="w-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-ink/90"
          >
            Expand to {expansionSteps[currentStep + 1].flag} {expansionSteps[currentStep + 1].country} →
          </button>
        </div>
      )}

      {currentStep === expansionSteps.length - 1 && (
        <div className="mt-8 border border-accent/30 bg-accent/5 p-5">
          <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
            Full Regional Presence Achieved
          </h3>
          <p className="mt-2 text-xs text-muted">
            Your company now operates across 6 ASEAN countries. Regulatory complexity is
            at maximum. Each country&apos;s laws must be complied with independently.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div>
              <p className="text-[10px] text-muted">Countries</p>
              <p className="text-lg font-bold text-ink">6</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">Legal Frameworks</p>
              <p className="text-lg font-bold text-ink">18+</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">Data Protection Laws</p>
              <p className="text-lg font-bold text-ink">6</p>
            </div>
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className="mt-8 border-t border-border pt-6">
        <h3 className="text-sm font-semibold text-ink">Expansion Timeline</h3>
        <div className="mt-4 space-y-3">
          {expandedCountries.map((s, i) => (
            <div key={s.countryCode} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={cn(
                  "flex h-6 w-6 items-center justify-center text-[10px] font-bold",
                  i === expandedCountries.length - 1 ? "bg-ink text-bg" : "bg-surface text-ink"
                )}>
                  {i + 1}
                </div>
                {i < expandedCountries.length - 1 && <div className="mt-1 h-3 w-px bg-border" />}
              </div>
              <div>
                <p className="text-xs font-semibold text-ink">{s.flag} {s.country}</p>
                <p className="text-[10px] text-muted">
                  Complexity: {s.cumulativeComplexity}/100
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
