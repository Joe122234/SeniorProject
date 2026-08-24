"use client";

import { useState, useMemo } from "react";
import { countries } from "@/data/countries";
import { cn } from "@/lib/utils";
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

  // Radar data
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

      {selectedCountries.length >= 2 && (
        <>
          {/* Radar chart */}
          <div className="mt-10 border border-border p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
              Radar Comparison
            </h2>
            <div className="mt-4 flex justify-center">
              <svg viewBox="0 0 500 400" className="w-full max-w-lg">
                {/* Radar background */}
                {[0.25, 0.5, 0.75, 1].map((scale) => (
                  <g key={scale}>
                    {radarDimensions.map((_, i) => {
                      const angle = (i * 2 * Math.PI) / radarDimensions.length - Math.PI / 2;
                      const x = 250 + Math.cos(angle) * 150 * scale;
                      const y = 175 + Math.sin(angle) * 150 * scale;
                      return i === 0 ? null : null;
                    })}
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
                {/* Axes */}
                {radarDimensions.map((_, i) => {
                  const angle = (i * 2 * Math.PI) / radarDimensions.length - Math.PI / 2;
                  const x = 250 + Math.cos(angle) * 150;
                  const y = 175 + Math.sin(angle) * 150;
                  return (
                    <line
                      key={i}
                      x1="250"
                      y1="175"
                      x2={x}
                      y2={y}
                      stroke="#D1D5DB"
                      strokeWidth="0.5"
                    />
                  );
                })}
                {/* Labels */}
                {radarDimensions.map((d, i) => {
                  const angle = (i * 2 * Math.PI) / radarDimensions.length - Math.PI / 2;
                  const x = 250 + Math.cos(angle) * 170;
                  const y = 175 + Math.sin(angle) * 170;
                  const label = categories.find((c) => c.key === d)?.label ?? d;
                  return (
                    <text
                      key={d}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-muted text-[10px]"
                    >
                      {label}
                    </text>
                  );
                })}
                {/* Data polygons */}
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
                    <polygon
                      key={idx}
                      points={points}
                      fill={color}
                      fillOpacity="0.1"
                      stroke={color}
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
            </div>
            {/* Legend */}
            <div className="mt-4 flex justify-center gap-4">
              {radarData.map((d, idx) => {
                const colors = ["#000022", "#EABA6B", "#6B7280", "#9CA3AF"];
                return (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <div
                      className="h-3 w-3"
                      style={{ backgroundColor: colors[idx % colors.length] }}
                    />
                    <span className="text-ink">{d.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Comparison table */}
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
                            <div>
                              <div className="flex items-center gap-2">
                                <div className="h-1.5 w-16 bg-surface">
                                  <div
                                    className="h-full bg-accent"
                                    style={{ width: `${val}%` }}
                                  />
                                </div>
                                <span className="text-xs font-semibold text-ink">{val}</span>
                              </div>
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

          {/* Why different section */}
          <div className="mt-10 border border-border p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
              Why are they different?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Differences in scores reflect variations in institutional structures, policy
              priorities, legal frameworks, and implementation capacity — not just raw rankings.
            </p>
            <div className="mt-6 space-y-4">
              {[
                {
                  step: "Institutional Structure",
                  desc: "Different government systems create different incentives for youth participation and policy-making.",
                },
                {
                  step: "Policy",
                  desc: "National priorities shape which issues receive attention and funding.",
                },
                {
                  step: "Legal Framework",
                  desc: "Laws create the rules of the game — who can participate, what protections exist.",
                },
                {
                  step: "Implementation",
                  desc: "Even strong laws can fail without effective enforcement and institutional capacity.",
                },
                {
                  step: "Observed Outcome",
                  desc: "The measurable differences we see in participation, opportunity, and access.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center bg-ink text-xs font-bold text-bg">
                      {i + 1}
                    </div>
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
        </>
      )}

      {selectedCountries.length < 2 && (
        <div className="mt-16 text-center">
          <p className="text-sm text-muted">
            Select at least 2 countries to see comparison.
          </p>
        </div>
      )}
    </div>
  );
}
