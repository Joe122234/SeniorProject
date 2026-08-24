"use client";

import { useState, useMemo } from "react";
import { countries } from "@/data/countries";
import { cn } from "@/lib/utils";

interface Weight {
  id: string;
  label: string;
  value: number;
}

const defaultWeights: Weight[] = [
  { id: "political", label: "Political Participation", value: 20 },
  { id: "economic", label: "Economic Opportunity", value: 20 },
  { id: "legal", label: "Legal Accessibility", value: 20 },
  { id: "digital", label: "Digital Rights", value: 20 },
  { id: "education", label: "Education", value: 20 },
];

function getCountryScore(country: typeof countries[0], weightId: string): number {
  switch (weightId) {
    case "political": return country.politics.youthParticipation;
    case "economic": return country.youth.economicOpportunity;
    case "legal": return Math.round((country.business.easeOfDoingBusiness + country.politics.youthParticipation) / 2);
    case "digital": return country.youth.digitalParticipation;
    case "education": return Math.round(country.youth.digitalParticipation * 0.8 + 15);
    default: return 50;
  }
}

export default function BuildIndex() {
  const [weights, setWeights] = useState<Weight[]>(defaultWeights);

  const updateWeight = (id: string, delta: number) => {
    setWeights((prev) => {
      const updated = prev.map((w) => w.id === id ? { ...w, value: Math.max(0, Math.min(100, w.value + delta)) } : w);
      const total = updated.reduce((a, b) => a + b.value, 0);
      if (total > 0) {
        return updated.map((w) => ({ ...w, value: Math.round((w.value / total) * 100) }));
      }
      return updated;
    });
  };

  const setWeight = (id: string, value: number) => {
    setWeights((prev) => {
      const updated = prev.map((w) => w.id === id ? { ...w, value } : w);
      const total = updated.reduce((a, b) => a + b.value, 0);
      if (total > 0) {
        return updated.map((w) => ({ ...w, value: Math.round((w.value / total) * 100) }));
      }
      return updated;
    });
  };

  const rankings = useMemo(() => {
    return countries.map((c) => {
      const score = weights.reduce((total, w) => {
        return total + (getCountryScore(c, w.id) * w.value) / 100;
      }, 0);
      return { country: c, score: Math.round(score * 10) / 10 };
    }).sort((a, b) => b.score - a.score);
  }, [weights]);

  const totalWeight = weights.reduce((a, b) => a + b.value, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Build Your Own Index
      </h1>
      <p className="mt-2 text-sm text-muted">
        Choose what you think matters. The rankings update in real-time.
      </p>
      <p className="mt-1 text-xs text-accent">
        There is no single &quot;best&quot; country without deciding what you value.
      </p>

      {/* Weight sliders */}
      <div className="mt-8 space-y-4">
        {weights.map((w) => (
          <div key={w.id} className="flex items-center gap-4">
            <span className="w-40 text-xs font-semibold text-ink">{w.label}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={w.value}
              onChange={(e) => setWeight(w.id, parseInt(e.target.value))}
              className="flex-1 accent-ink"
            />
            <span className="w-8 text-right text-xs font-bold text-ink">{w.value}%</span>
          </div>
        ))}
      </div>

      {totalWeight !== 100 && (
        <p className="mt-2 text-xs text-accent">
          Total: {totalWeight}% (weights are auto-normalized)
        </p>
      )}

      {/* Rankings */}
      <div className="mt-10">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
          Rankings
        </h2>

        {/* Top 3 podium */}
        <div className="mt-6 flex items-end justify-center gap-4">
          {[rankings[1], rankings[0], rankings[2]].filter(Boolean).map((entry, i) => {
            const heights = ["h-24", "h-32", "h-20"];
            const medals = ["🥈", "🥇", "🥉"];
            return (
              <div key={entry.country.id} className="text-center">
                <p className="text-2xl">{medals[i]}</p>
                <p className="mt-1 text-lg">{entry.country.flag}</p>
                <p className="text-xs font-semibold text-ink">{entry.country.name}</p>
                <p className="text-xs text-muted">{entry.score}</p>
                <div className={cn("mt-1 w-20 bg-accent", heights[i])} />
              </div>
            );
          })}
        </div>

        {/* Full rankings */}
        <div className="mt-8 border border-border">
          <div className="grid grid-cols-12 gap-2 border-b border-border bg-surface px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
            <div className="col-span-1">#</div>
            <div className="col-span-4">Country</div>
            <div className="col-span-2 text-right">Score</div>
            <div className="col-span-5">Breakdown</div>
          </div>
          {rankings.map((entry, i) => (
            <div
              key={entry.country.id}
              className={cn(
                "grid grid-cols-12 items-center gap-2 border-b border-border px-4 py-3",
                i < 3 && "bg-accent/5"
              )}
            >
              <div className="col-span-1 text-xs font-bold text-ink">{i + 1}</div>
              <div className="col-span-4">
                <span className="text-sm font-semibold text-ink">
                  {entry.country.flag} {entry.country.name}
                </span>
              </div>
              <div className="col-span-2 text-right text-sm font-bold text-ink">
                {entry.score}
              </div>
              <div className="col-span-5">
                <div className="flex gap-0.5">
                  {weights.map((w) => {
                    const val = getCountryScore(entry.country, w.id);
                    return (
                      <div
                        key={w.id}
                        className="h-4 bg-accent"
                        style={{
                          width: `${(w.value / 100) * (val / 100) * 60}px`,
                          opacity: 0.3 + (val / 100) * 0.7,
                        }}
                        title={`${w.label}: ${val}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Methodology note */}
      <div className="mt-8 border border-border p-5">
        <h3 className="text-sm font-semibold text-ink">Methodology</h3>
        <p className="mt-2 text-xs text-muted">
          Each country is scored on 5 dimensions (0-100). Your weights determine how much each
          dimension contributes to the final score. The formula is:
        </p>
        <p className="mt-2 font-mono text-xs text-ink bg-surface p-2">
          Score = Σ (dimension_score × weight%) across all 5 dimensions
        </p>
        <p className="mt-2 text-xs text-muted">
          All data is demonstration data. This tool teaches that rankings depend on what you choose to measure.
        </p>
      </div>
    </div>
  );
}
