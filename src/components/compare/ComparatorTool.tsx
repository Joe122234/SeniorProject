"use client";

import { useState, useMemo } from "react";
import { countries } from "@/data/countries";
import { legalScenarios } from "@/data/legal-scenarios";
import { cn } from "@/lib/utils";
import { IracAnalysisCard } from "./IracAnalysis";
import { JurisdictionalConflicts } from "./JurisdictionalConflicts";
import { LegalHeatmap } from "./LegalHeatmap";
import { getEnforcementByCountry } from "@/data/enforcement-data";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Country } from "@/types/country";

const categories = [
  { key: "politicalSystem", label: "Political System" },
  { key: "youthParticipation", label: "Youth Participation" },
  { key: "easeOfDoingBusiness", label: "Ease of Business" },
  { key: "economicOpportunity", label: "Economic Opportunity" },
  { key: "digitalParticipation", label: "Digital Participation" },
  { key: "education", label: "Education" },
  { key: "dataProtection", label: "Data Protection" },
  { key: "corporateLaw", label: "Corporate Law" },
  { key: "employmentLaw", label: "Employment Law" },
  { key: "youthPolicies", label: "Youth Policies" },
];

function getScore(c: Country, key: string): number | string {
  switch (key) {
    case "politicalSystem": return c.politics.system;
    case "youthParticipation": return c.politics.youthParticipation;
    case "easeOfDoingBusiness": return c.business.easeOfDoingBusiness;
    case "economicOpportunity": return c.youth.economicOpportunity;
    case "digitalParticipation": return c.youth.digitalParticipation;
    case "education": return c.youth.education;
    case "dataProtection": return c.law.dataProtection;
    case "corporateLaw": return c.law.corporateLaw;
    case "employmentLaw": return c.law.employmentLaw;
    case "youthPolicies": return c.youth.policies.join(", ");
    default: return "—";
  }
}

function isNumeric(val: number | string): val is number {
  return typeof val === "number";
}

export default function ComparatorTool() {
  const [selected, setSelected] = useState<string[]>([]);
  const [selectedScenario, setSelectedScenario] = useState(legalScenarios[0].id);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 4
        ? [...prev, id]
        : prev
    );
  };

  const selectedCountries = useMemo(
    () => selected.map((id) => countries.find((c) => c.id === id)).filter(Boolean) as Country[],
    [selected]
  );

  const scenario = legalScenarios.find((s) => s.id === selectedScenario) || legalScenarios[0];

  const radarDimensions = ["youthParticipation", "easeOfDoingBusiness", "economicOpportunity", "digitalParticipation"];
  const radarData = selectedCountries.map((c) => ({
    name: `${c.flag} ${c.name}`,
    values: radarDimensions.map((d) => getScore(c, d) as number),
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Country Comparator
      </h1>
      <p className="mt-2 text-sm text-muted">
        Select up to 4 countries to compare across key dimensions.
      </p>

      {/* Country selector */}
      <div className="mt-6 flex flex-wrap gap-2">
        {countries.map((c) => (
          <button
            key={c.id}
            onClick={() => toggle(c.id)}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold transition-all",
              selected.includes(c.id)
                ? "bg-ink text-bg"
                : "border border-border text-ink hover:border-ink"
            )}
          >
            {c.flag} {c.name}
          </button>
        ))}
      </div>

      {selectedCountries.length >= 2 ? (
        <Tabs defaultValue="legal-scenarios" className="mt-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="legal-scenarios">Legal Scenarios (IRAC)</TabsTrigger>
            <TabsTrigger value="jurisdictional">Jurisdictional Conflicts</TabsTrigger>
            <TabsTrigger value="score-comparison">Score Comparison</TabsTrigger>
          </TabsList>

          {/* TAB 1: Legal Scenarios IRAC */}
          <TabsContent value="legal-scenarios" className="mt-6">
            <div className="mb-4">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                Legal Scenario Analysis
              </h2>
              <p className="text-sm text-muted mt-1">
                Select a scenario to see IRAC analysis for each selected jurisdiction.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {legalScenarios.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedScenario(s.id)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-semibold transition-all",
                    selectedScenario === s.id
                      ? "bg-accent text-ink"
                      : "border border-border text-ink hover:border-ink"
                  )}
                >
                  {s.title}
                </button>
              ))}
            </div>
            <div className="mb-4 p-4 border border-border bg-surface">
              <p className="text-sm text-muted">{scenario.description}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {selectedCountries.map((c) => {
                const analysis = scenario.irac[c.id];
                if (!analysis) {
                  return (
                    <div key={c.id} className="border border-border p-4 text-sm text-muted">
                      No IRAC analysis available for {c.name}.
                    </div>
                  );
                }
                return (
                  <IracAnalysisCard
                    key={c.id}
                    countryCode={c.id}
                    countryName={`${c.flag} ${c.name}`}
                    analysis={analysis}
                  />
                );
              })}
            </div>
          </TabsContent>

          {/* TAB 2: Jurisdictional Conflicts */}
          <TabsContent value="jurisdictional" className="mt-6">
            <div className="mb-6">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                Jurisdictional Conflicts
              </h2>
              <p className="text-sm text-muted mt-1">
                How do legal obligations clash when operating across borders?
              </p>
            </div>
            {selectedCountries.map((c) => (
              <div key={c.id} className="mb-8">
                <h3 className="font-[family-name:var(--font-source-serif)] text-lg font-semibold text-[#000022] mb-3">
                  {c.flag} {c.name}
                </h3>
                <JurisdictionalConflicts countryCode={c.id} countryName={c.name} />
              </div>
            ))}
            <div className="mt-8">
              <h3 className="font-[family-name:var(--font-source-serif)] text-lg font-semibold text-[#000022] mb-3">
                Enforcement Intensity Heatmaps
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {selectedCountries.map((c) => (
                  <LegalHeatmap key={c.id} countryCode={c.id} countryName={`${c.flag} ${c.name}`} />
                ))}
              </div>
            </div>
          </TabsContent>

          {/* TAB 3: Score Comparison (original) */}
          <TabsContent value="score-comparison" className="mt-6">
            {/* Radar chart */}
            <div className="border border-border p-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
                Radar Comparison
              </h2>
              <div className="mt-4 flex justify-center">
                <svg viewBox="0 0 500 400" className="w-full max-w-lg">
                  {[0.25, 0.5, 0.75, 1].map((scale) => (
                    <g key={scale}>
                      <polygon
                        points={radarDimensions
                          .map((_, i) => {
                            const angle = (i * 2 * Math.PI) / radarDimensions.length - Math.PI / 2;
                            return `${250 + Math.cos(angle) * 150 * scale},${175 + Math.sin(angle) * 150 * scale}`;
                          })
                          .join(" ")}
                        fill="none"
                        stroke="#D1D5DB"
                        strokeWidth="0.5"
                      />
                    </g>
                  ))}
                  {radarDimensions.map((_, i) => {
                    const angle = (i * 2 * Math.PI) / radarDimensions.length - Math.PI / 2;
                    const x = 250 + Math.cos(angle) * 150;
                    const y = 175 + Math.sin(angle) * 150;
                    return (
                      <line key={i} x1="250" y1="175" x2={x} y2={y} stroke="#D1D5DB" strokeWidth="0.5" />
                    );
                  })}
                  {radarDimensions.map((d, i) => {
                    const angle = (i * 2 * Math.PI) / radarDimensions.length - Math.PI / 2;
                    const x = 250 + Math.cos(angle) * 170;
                    const y = 175 + Math.sin(angle) * 170;
                    const label = categories.find((c) => c.key === d)?.label ?? d;
                    return (
                      <text key={d} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-muted text-[10px]">
                        {label}
                      </text>
                    );
                  })}
                  {radarData.map((d, idx) => {
                    const colors = ["#000022", "#EABA6B", "#6B7280", "#9CA3AF"];
                    const color = colors[idx % colors.length];
                    const points = d.values
                      .map((v, i) => {
                        const angle = (i * 2 * Math.PI) / radarDimensions.length - Math.PI / 2;
                        const scale = v / 100;
                        return `${250 + Math.cos(angle) * 150 * scale},${175 + Math.sin(angle) * 150 * scale}`;
                      })
                      .join(" ");
                    return (
                      <polygon key={idx} points={points} fill={color} fillOpacity="0.1" stroke={color} strokeWidth="2" />
                    );
                  })}
                </svg>
              </div>
              <div className="mt-4 flex justify-center gap-4">
                {radarData.map((d, idx) => {
                  const colors = ["#000022", "#EABA6B", "#6B7280", "#9CA3AF"];
                  return (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3" style={{ backgroundColor: colors[idx % colors.length] }} />
                      <span className="text-ink">{d.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Score table */}
            <div className="mt-8 overflow-x-auto border border-border">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface">
                    <th className="px-4 py-3 font-semibold text-ink">Category</th>
                    {selectedCountries.map((c) => (
                      <th key={c.id} className="px-4 py-3 font-semibold text-ink">
                        {c.flag} {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat.key} className="border-b border-border">
                      <td className="px-4 py-3 font-medium text-ink">{cat.label}</td>
                      {selectedCountries.map((c) => {
                        const val = getScore(c, cat.key);
                        return (
                          <td key={c.id} className="px-4 py-3 text-muted">
                            {isNumeric(val) ? (
                              <div className="flex items-center gap-2">
                                <div className="h-1.5 w-16 bg-surface">
                                  <div className="h-full bg-accent" style={{ width: `${val}%` }} />
                                </div>
                                <span className="text-xs font-semibold text-ink">{val}</span>
                              </div>
                            ) : (
                              <span className="text-xs">{val}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Why different */}
            <div className="mt-10 border border-border p-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
                Why are they different?
              </h2>
              <p className="mt-2 text-sm text-muted">
                Differences in scores reflect variations in institutional structures, policy priorities, legal frameworks, and implementation capacity.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  { step: "Institutional Structure", desc: "Different government systems create different incentives for youth participation and policy-making." },
                  { step: "Policy", desc: "National priorities shape which issues receive attention and funding." },
                  { step: "Legal Framework", desc: "Laws create the rules of the game — who can participate, what protections exist." },
                  { step: "Implementation", desc: "Even strong laws can fail without effective enforcement and institutional capacity." },
                  { step: "Observed Outcome", desc: "The measurable differences we see in participation, opportunity, and access." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center bg-ink text-xs font-bold text-bg">{i + 1}</div>
                      {i < 4 && <div className="h-4 w-px bg-border" />}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-semibold text-ink">{item.step}</p>
                      <p className="mt-1 text-xs text-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="mt-16 text-center">
          <p className="text-sm text-muted">Select at least 2 countries to see comparison.</p>
        </div>
      )}
    </div>
  );
}
