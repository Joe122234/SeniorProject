"use client";

import { useState } from "react";
import { countries } from "@/data/countries";
import { policyProblems, policyInterventions, getPolicyAnalysis } from "@/data/scenarios/policy";
import { cn } from "@/lib/utils";

export default function PolicyBuilder() {
  const [problem, setProblem] = useState<string | null>(null);
  const [intervention, setIntervention] = useState<string | null>(null);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const toggleCountry = (code: string) => {
    setSelectedCountries((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const canAnalyze = problem && intervention && selectedCountries.length >= 2;

  const analysis = showResults && problem && intervention
    ? getPolicyAnalysis(problem, intervention, selectedCountries)
    : null;

  const selectedProblem = policyProblems.find((p) => p.id === problem);
  const selectedIntervention = policyInterventions.find((i) => i.id === intervention);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Policy Builder
      </h1>
      <p className="mt-2 text-sm text-muted">
        If you were ASEAN, what would you change? Design a policy and see its
        implications.
      </p>

      {/* Step 1: Problem */}
      <section className="mt-10">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
          Step 1: Choose a Problem
        </h2>
        <div className="mt-4 space-y-3">
          {policyProblems.map((p) => (
            <button
              key={p.id}
              onClick={() => setProblem(p.id)}
              className={cn(
                "w-full border p-4 text-left transition-colors",
                problem === p.id
                  ? "border-ink bg-ink text-bg"
                  : "border-border text-ink hover:border-ink"
              )}
            >
              <p className="text-sm font-semibold">{p.title}</p>
              <p className={cn("mt-1 text-xs", problem === p.id ? "text-bg/70" : "text-muted")}>
                {p.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Step 2: Intervention */}
      {problem && (
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            Step 2: Choose an Intervention
          </h2>
          <div className="mt-4 space-y-3">
            {policyInterventions.map((i) => (
              <button
                key={i.id}
                onClick={() => setIntervention(i.id)}
                className={cn(
                  "w-full border p-4 text-left transition-colors",
                  intervention === i.id
                    ? "border-ink bg-ink text-bg"
                    : "border-border text-ink hover:border-ink"
                )}
              >
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold">{i.title}</p>
                  <span className={cn(
                    "px-1.5 py-0.5 text-[10px] font-semibold uppercase",
                    intervention === i.id ? "bg-bg/20 text-bg" : "bg-surface text-muted"
                  )}>
                    {i.type}
                  </span>
                </div>
                <p className={cn("mt-1 text-xs", intervention === i.id ? "text-bg/70" : "text-muted")}>
                  {i.description}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Step 3: Countries */}
      {intervention && (
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            Step 3: Select Countries (at least 2)
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {countries.map((c) => (
              <button
                key={c.id}
                onClick={() => toggleCountry(c.code)}
                className={cn(
                  "px-3 py-1.5 text-xs font-semibold transition-all",
                  selectedCountries.includes(c.code)
                    ? "bg-ink text-bg"
                    : "border border-border text-ink hover:border-ink"
                )}
              >
                {c.flag} {c.name}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Analyze button */}
      {canAnalyze && !showResults && (
        <div className="mt-10">
          <button
            onClick={() => setShowResults(true)}
            className="w-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-ink/90"
          >
            Analyze Policy Proposal →
          </button>
        </div>
      )}

      {/* Results */}
      {showResults && analysis && selectedProblem && selectedIntervention && (
        <div className="mt-10 space-y-6">
          <div className="border border-accent p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Your Policy Proposal
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-ink">
              {selectedIntervention.title}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Addressing <strong>{selectedProblem.title}</strong> in{" "}
              {selectedCountries.map((c) => countries.find((ct) => ct.code === c)?.flag).join(" ")}
            </p>
          </div>

          {/* Analysis grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Advantages</h3>
              <ul className="mt-2 space-y-1">
                {analysis.advantages.map((a, i) => (
                  <li key={i} className="text-xs text-muted">+ {a}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Trade-offs</h3>
              <ul className="mt-2 space-y-1">
                {analysis.tradeoffs.map((t, i) => (
                  <li key={i} className="text-xs text-muted">− {t}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Political Barriers</h3>
              <ul className="mt-2 space-y-1">
                {analysis.politicalBarriers.map((b, i) => (
                  <li key={i} className="text-xs text-muted">⚠ {b}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Legal Barriers</h3>
              <ul className="mt-2 space-y-1">
                {analysis.legalBarriers.map((b, i) => (
                  <li key={i} className="text-xs text-muted">⚠ {b}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Business Implications</h3>
              <ul className="mt-2 space-y-1">
                {analysis.businessImplications.map((b, i) => (
                  <li key={i} className="text-xs text-muted">• {b}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Youth Impact</h3>
              <ul className="mt-2 space-y-1">
                {analysis.youthImpact.map((y, i) => (
                  <li key={i} className="text-xs text-muted">★ {y}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feasibility */}
          <div className="border border-border p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">Feasibility Assessment</h3>
              <span className={cn(
                "px-2 py-0.5 text-xs font-semibold",
                analysis.feasibilityScore > 60 ? "bg-green-100 text-green-800" :
                analysis.feasibilityScore > 35 ? "bg-yellow-100 text-yellow-800" :
                "bg-red-100 text-red-800"
              )}>
                {analysis.feasibilityScore}/100
              </span>
            </div>
            <div className="mt-3 h-2 w-full bg-surface">
              <div
                className={cn(
                  "h-full",
                  analysis.feasibilityScore > 60 ? "bg-green-500" :
                  analysis.feasibilityScore > 35 ? "bg-yellow-500" :
                  "bg-red-500"
                )}
                style={{ width: `${analysis.feasibilityScore}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted">
              Implementation cost: {analysis.implementationCost}
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={() => { setShowResults(false); setProblem(null); setIntervention(null); setSelectedCountries([]); }}
              className="border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
            >
              Design Another Policy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
