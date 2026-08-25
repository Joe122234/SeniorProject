"use client";

import { useState } from "react";
import { countries } from "@/data/countries";
import { businessSteps, type ScenarioChoice } from "@/data/scenarios/business";
import { legalScenarios } from "@/data/legal-scenarios";
import { getEnforcementByCountry } from "@/data/enforcement-data";
import { cn } from "@/lib/utils";
import { LegalMemo } from "./LegalMemo";
import { Badge } from "@/components/ui/badge";
import { IracAnalysisCard } from "@/components/compare/IracAnalysis";

interface Selections {
  age: number;
  country: string;
  businessType: string;
  founders: number;
  capital: number;
}

interface StepResult {
  stepId: number;
  choiceId: string;
  choice: ScenarioChoice;
}

const countryIds: Record<string, string> = {
  Thailand: "TH",
  Singapore: "SG",
  Indonesia: "ID",
  Philippines: "PH",
  Vietnam: "VN",
  Malaysia: "MY",
  Cambodia: "KH",
  Laos: "LA",
  Myanmar: "MM",
  Brunei: "BN",
};

export default function BusinessSimulator() {
  const [phase, setPhase] = useState<"setup" | "running" | "results">("setup");
  const [selections, setSelections] = useState<Selections>({
    age: 19,
    country: "thailand",
    businessType: "Technology Startup",
    founders: 2,
    capital: 50000,
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [results, setResults] = useState<StepResult[]>([]);
  const [impact, setImpact] = useState({
    legalComplexity: 0,
    crossBorderFriction: 0,
    youthAccessibility: 100,
    regulatoryExposure: 0,
  });

  const handleSetupChange = (field: keyof Selections, value: number | string) => {
    setSelections((prev) => ({ ...prev, [field]: value }));
  };

  const startSimulation = () => {
    setPhase("running");
    setCurrentStep(0);
    setResults([]);
    setImpact({ legalComplexity: 0, crossBorderFriction: 0, youthAccessibility: 100, regulatoryExposure: 0 });
  };

  const handleChoice = (choice: ScenarioChoice) => {
    const newResult: StepResult = {
      stepId: businessSteps[currentStep].id,
      choiceId: choice.id,
      choice,
    };

    const newResults = [...results, newResult];
    setResults(newResults);

    setImpact((prev) => ({
      legalComplexity: Math.min(100, prev.legalComplexity + choice.impact.legalComplexity / 3),
      crossBorderFriction: Math.min(100, prev.crossBorderFriction + choice.impact.crossBorderFriction / 3),
      youthAccessibility: Math.max(0, prev.youthAccessibility - choice.impact.youthAccessibility / 10 + 5),
      regulatoryExposure: Math.min(100, prev.regulatoryExposure + choice.impact.regulatoryExposure / 3),
    }));

    if (currentStep < businessSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setPhase("results");
    }
  };

  const resetSimulation = () => {
    setPhase("setup");
    setCurrentStep(0);
    setResults([]);
    setImpact({ legalComplexity: 0, crossBorderFriction: 0, youthAccessibility: 100, regulatoryExposure: 0 });
  };

  const selectedCountry = countries.find((c) => c.id === selections.country);
  const countryCode = selectedCountry ? countryIds[selectedCountry.name] : "TH";
  const enforcement = countryCode ? getEnforcementByCountry(countryCode) : [];
  const startScenario = legalScenarios.find((s) => s.id === "start-company");

  // Setup phase
  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
          Start a Business
        </h1>
        <p className="mt-2 text-sm text-muted">
          Put yourself inside the system. Configure your scenario and see how
          legal and political frameworks shape your journey.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <label className="text-xs font-semibold text-ink">Your Age</label>
            <input
              type="number"
              min={15}
              max={30}
              value={selections.age}
              onChange={(e) => handleSetupChange("age", parseInt(e.target.value) || 18)}
              className="mt-1 w-full border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
            {selections.age < 18 && (
              <p className="mt-1 text-xs text-accent">
                Under 18: Some legal capacities may be restricted.
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-ink">Country</label>
            <select
              value={selections.country}
              onChange={(e) => handleSetupChange("country", e.target.value)}
              className="mt-1 w-full border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            >
              {countries.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-ink">Business Type</label>
            <select
              value={selections.businessType}
              onChange={(e) => handleSetupChange("businessType", e.target.value)}
              className="mt-1 w-full border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            >
              <option>Technology Startup</option>
              <option>E-Commerce</option>
              <option>Food & Beverage</option>
              <option>Education Technology</option>
              <option>Financial Technology</option>
              <option>Consulting</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-ink">Number of Founders</label>
            <input
              type="number"
              min={1}
              max={10}
              value={selections.founders}
              onChange={(e) => handleSetupChange("founders", parseInt(e.target.value) || 1)}
              className="mt-1 w-full border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-ink">Initial Capital (USD)</label>
            <input
              type="number"
              min={1000}
              step={1000}
              value={selections.capital}
              onChange={(e) => handleSetupChange("capital", parseInt(e.target.value) || 10000)}
              className="mt-1 w-full border border-border bg-bg px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>

          {selectedCountry && (
            <div className="border border-border p-4">
              <p className="text-xs font-semibold text-ink">
                {selectedCountry.flag} {selectedCountry.name} — Business Environment
              </p>
              <p className="mt-1 text-xs text-muted">
                {selectedCountry.business.environment}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs text-muted">Ease of Business:</span>
                <div className="h-1.5 w-24 bg-surface">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${selectedCountry.business.easeOfDoingBusiness}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-ink">
                  {selectedCountry.business.easeOfDoingBusiness}
                </span>
              </div>
              {/* Legal framework preview */}
              <div className="mt-3 border-t border-border pt-3">
                <p className="text-[10px] font-semibold text-muted uppercase tracking-wide">Legal Framework</p>
                <div className="mt-1 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-muted">Data Protection:</span>{" "}
                    <span className="font-medium">{selectedCountry.law.dataProtection}/100</span>
                  </div>
                  <div>
                    <span className="text-muted">Corporate:</span>{" "}
                    <span className="font-medium">{selectedCountry.law.corporateLaw}/100</span>
                  </div>
                  <div>
                    <span className="text-muted">Employment:</span>{" "}
                    <span className="font-medium">{selectedCountry.law.employmentLaw}/100</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={startSimulation}
            className="w-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-ink/90"
          >
            Begin Simulation →
          </button>
        </div>
      </div>
    );
  }

  // Running phase
  if (phase === "running") {
    const step = businessSteps[currentStep];
    const progress = ((currentStep + 1) / businessSteps.length) * 100;
    const countryEffects = step.choices[0].countryEffects?.[selectedCountry?.code || "TH"];

    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Step {currentStep + 1} of {businessSteps.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="mt-2 h-1 w-full bg-surface">
            <div className="h-full bg-accent transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Step content */}
        <div className="border border-border p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Step {String(step.id).padStart(2, "0")}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            {step.title}
          </h2>
          <p className="mt-2 text-sm text-muted">{step.description}</p>

          {/* Country-specific legal context */}
          {selectedCountry && countryCode && (
            <div className="mt-4 border-l-2 border-accent pl-4 space-y-3">
              <p className="text-xs font-semibold text-ink">
                Legal Analysis — {selectedCountry.name}:
              </p>
              {countryEffects?.map((effect, i) => (
                <div key={i} className="text-xs text-muted">
                  <span className="font-medium text-ink">{effect.field}:</span> {effect.detail}
                </div>
              ))}
              {/* Statutory citation for this step */}
              {startScenario?.irac[countryCode] && currentStep <= 1 && (
                <div className="mt-2 bg-[#000022]/5 p-2 rounded text-xs">
                  <span className="font-semibold">Citation: </span>
                  <span className="font-mono">{startScenario.irac[countryCode].citation}</span>
                </div>
              )}
              {/* Enforcement warning for high-impact steps */}
              {step.choices.some((c) => c.impact.legalComplexity > 50) && enforcement.length > 0 && (
                <div className="mt-2 bg-red-50 border border-red-200 p-2 rounded text-xs text-red-800">
                  <span className="font-semibold">Enforcement: </span>
                  {enforcement[0].enforcementBody} — {enforcement[0].penalties[0]?.description}
                </div>
              )}
            </div>
          )}

          {/* Choices */}
          <div className="mt-6 space-y-3">
            {step.choices.map((choice) => (
              <button
                key={choice.id}
                onClick={() => handleChoice(choice)}
                className="w-full border border-border p-4 text-left transition-colors hover:border-ink"
              >
                <p className="text-sm font-semibold text-ink">{choice.label}</p>
                <p className="mt-1 text-xs text-muted">{choice.description}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="text-[10px] text-muted">
                    Legal complexity: {choice.impact.legalComplexity > 50 ? "High" : choice.impact.legalComplexity > 25 ? "Medium" : "Low"}
                  </span>
                  <span className="text-[10px] text-muted">
                    Youth accessibility: {choice.impact.youthAccessibility > 70 ? "High" : choice.impact.youthAccessibility > 40 ? "Medium" : "Low"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Running impact */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Legal Complexity", value: impact.legalComplexity },
            { label: "Cross-Border Friction", value: impact.crossBorderFriction },
            { label: "Youth Accessibility", value: impact.youthAccessibility },
            { label: "Regulatory Exposure", value: impact.regulatoryExposure },
          ].map((m) => (
            <div key={m.label} className="border border-border p-3">
              <p className="text-[10px] text-muted">{m.label}</p>
              <div className="mt-1 h-1.5 w-full bg-surface">
                <div className="h-full bg-accent" style={{ width: `${m.value}%` }} />
              </div>
              <p className="mt-0.5 text-xs font-semibold text-ink">{Math.round(m.value)}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Results phase
  const memoAnswers: Record<string, string> = {};
  if (selectedCountry && countryCode) {
    memoAnswers[countryCode] = `A ${selections.age}-year-old founder with ${selections.founders} co-founder(s) and $${selections.capital.toLocaleString()} capital is forming a ${selections.businessType} in ${selectedCountry.name}. Key decisions: ${results.map((r) => r.choice.label).join("; ")}.`;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Your Business Journey
      </h1>
      <p className="mt-2 text-sm text-muted">
        Here&apos;s how your decisions shaped your company&apos;s legal landscape.
      </p>

      {/* Country context */}
      {selectedCountry && (
        <div className="mt-6 border border-border p-4">
          <p className="text-xs font-semibold text-ink">
            {selectedCountry.flag} {selectedCountry.name} — {selections.businessType}
          </p>
          <p className="mt-1 text-xs text-muted">
            Age: {selections.age} · Founders: {selections.founders} · Capital: ${selections.capital.toLocaleString()}
          </p>
        </div>
      )}

      {/* Final metrics */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Legal Complexity", value: Math.round(impact.legalComplexity) },
          { label: "Cross-Border Friction", value: Math.round(impact.crossBorderFriction) },
          { label: "Youth Accessibility", value: Math.round(impact.youthAccessibility) },
          { label: "Regulatory Exposure", value: Math.round(impact.regulatoryExposure) },
        ].map((m) => (
          <div key={m.label} className="border border-border p-4 text-center">
            <div className="relative mx-auto h-16 w-16">
              <svg className="h-16 w-16 -rotate-90" viewBox="0 0 36 36">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#F0F0F0" strokeWidth="3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#EABA6B" strokeWidth="3" strokeDasharray={`${m.value}, 100`} />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-ink">
                {m.value}
              </span>
            </div>
            <p className="mt-2 text-xs text-muted">{m.label}</p>
          </div>
        ))}
      </div>

      {/* IRAC Analysis for selected country */}
      {selectedCountry && countryCode && startScenario?.irac[countryCode] && (
        <div className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink mb-4">
            Legal Analysis: Starting a Company in {selectedCountry.name}
          </h2>
          <IracAnalysisCard
            countryCode={countryCode}
            countryName={`${selectedCountry.flag} ${selectedCountry.name}`}
            analysis={startScenario.irac[countryCode]}
          />
        </div>
      )}

      {/* Decision timeline */}
      <div className="mt-10 border-t border-border pt-8">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
          Decision Timeline
        </h2>
        <div className="mt-4 space-y-4">
          {results.map((r, i) => {
            const step = businessSteps.find((s) => s.id === r.stepId);
            const stepCountryEffects = step?.choices[0].countryEffects?.[selectedCountry?.code || "TH"];
            return (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-8 w-8 items-center justify-center bg-ink text-xs font-bold text-bg">
                    {String(r.stepId).padStart(2, "0")}
                  </div>
                  {i < results.length - 1 && <div className="mt-1 h-4 w-px bg-border" />}
                </div>
                <div className="pb-4 flex-1">
                  <p className="text-sm font-semibold text-ink">{step?.title}</p>
                  <p className="mt-1 text-xs text-muted">{r.choice.label}</p>
                  <p className="mt-0.5 text-[10px] text-muted">{r.choice.description}</p>
                  {stepCountryEffects && stepCountryEffects.length > 0 && (
                    <div className="mt-2 bg-[#000022]/5 p-2 rounded text-[10px] text-muted">
                      {stepCountryEffects.map((e, j) => (
                        <div key={j}>
                          <span className="font-medium">{e.field}:</span> {e.detail}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legal Memo */}
      <div className="mt-10">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink mb-4">
          Professional Legal Memorandum
        </h2>
        <LegalMemo
          scenarioTitle="Starting a Technology Business"
          scenarioDescription={`A ${selections.age}--year-old wants to form a ${selections.businessType} in ${selectedCountry?.name || "Southeast Asia"} with ${selections.founders} founder(s) and $${selections.capital.toLocaleString()} in capital.`}
          selectedCountries={selectedCountry ? [{ code: countryCode, name: selectedCountry.name }] : []}
          answers={memoAnswers}
        />
      </div>

      {/* Lessons */}
      <div className="mt-8 border border-accent/30 bg-accent/5 p-5">
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
          What You Learned
        </h3>
        <ul className="mt-3 space-y-2">
          <li className="text-xs text-muted">
            • Business registration time varies dramatically: 1 day (Singapore) to 47 days (Indonesia)
          </li>
          <li className="text-xs text-muted">
            • Data protection laws apply from day one — even before you collect user data
          </li>
          <li className="text-xs text-muted">
            • Cross-border expansion multiplies legal complexity exponentially
          </li>
          <li className="text-xs text-muted">
            • IP protection costs vary 5x across ASEAN jurisdictions
          </li>
          <li className="text-xs text-muted">
            • Dispute resolution mechanisms differ — arbitration is often faster than litigation
          </li>
        </ul>
      </div>

      {/* Change One Thing */}
      <div className="mt-8 border border-border p-5">
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
          Change One Thing
        </h3>
        <p className="mt-1 text-xs text-muted">
          What if you changed one variable? How would the outcome differ?
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { label: "Age: 19 → 17", detail: "Contractual capacity changes. May need guardian consent." },
            { label: "Country: TH → SG", detail: "Faster registration, fewer ownership restrictions." },
            { label: "Capital: $50K → $10K", detail: "BOI promotion thresholds may not be met." },
            { label: "Founders: 2 → 1", detail: "Sole proprietorship simpler but more personal risk." },
          ].map((item) => (
            <div key={item.label} className="border border-border p-3 text-xs">
              <p className="font-semibold text-ink">{item.label}</p>
              <p className="mt-0.5 text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={resetSimulation}
          className="border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
        >
          Try a Different Scenario
        </button>
      </div>
    </div>
  );
}
