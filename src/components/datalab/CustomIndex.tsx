"use client";

import { useState, useMemo } from "react";
import { indicators } from "@/data/datalab/indicators";
import { observations } from "@/data/datalab/observations";
import { datalabCountries } from "@/data/datalab/countries";
import { normalizeValue, getIndicatorRange } from "@/lib/datalab-utils";

interface CustomIndexProps {
  year: number;
}

interface Weight {
  indicatorId: string;
  weight: number;
}

const MAX_INDICATORS = 8;
const MIN_INDICATORS = 3;

export function CustomIndex({ year }: CustomIndexProps) {
  const [weights, setWeights] = useState<Weight[]>([
    { indicatorId: "political_participation", weight: 20 },
    { indicatorId: "legal_accessibility", weight: 30 },
    { indicatorId: "economic_opportunity", weight: 25 },
    { indicatorId: "entrepreneurship_confidence", weight: 15 },
    { indicatorId: "digital_rights_awareness", weight: 10 },
  ]);

  const totalWeight = weights.reduce((s, w) => s + w.weight, 0);

  const availableIndicators = useMemo(() => {
    const used = new Set(weights.map((w) => w.indicatorId));
    return indicators.filter((i) => !used.has(i.id));
  }, [weights]);

  const setWeight = (idx: number, val: number) => {
    setWeights((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], weight: val };
      return next;
    });
  };

  const addIndicator = (indicatorId: string) => {
    if (weights.length >= MAX_INDICATORS) return;
    const perIndicator = Math.floor(100 / (weights.length + 1));
    const newWeights = weights.map((w) => ({ ...w, weight: perIndicator }));
    const remainder = 100 - newWeights.reduce((s, w) => s + w.weight, 0);
    newWeights.push({ indicatorId, weight: perIndicator + remainder });
    setWeights(newWeights);
  };

  const removeIndicator = (idx: number) => {
    if (weights.length <= MIN_INDICATORS) return;
    setWeights((prev) => prev.filter((_, i) => i !== idx));
  };

  const rankings = useMemo(() => {
    // Normalize each indicator to 0-100 using min-max scaling
    const ranges: Record<string, { min: number; max: number }> = {};
    for (const w of weights) {
      ranges[w.indicatorId] = getIndicatorRange(w.indicatorId, year);
    }

    return datalabCountries
      .map((country) => {
        let score = 0;
        for (const w of weights) {
          const obs = observations.find(
            (o) => o.countryId === country.id && o.indicatorId === w.indicatorId && o.year === year
          );
          if (obs) {
            const range = ranges[w.indicatorId];
            const normalized = normalizeValue(obs.value, range.min, range.max);
            score += normalized * (w.weight / (totalWeight || 100));
          }
        }
        return { country, score: Math.round(score * 10) / 10 };
      })
      .sort((a, b) => b.score - a.score);
  }, [weights, year, totalWeight]);

  return (
    <div className="border border-border bg-bg p-4 space-y-4">
      <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-ink">
        Build Your Own Index
      </h3>
      <p className="text-[10px] text-muted leading-relaxed">
        Adjust weights and select indicators to see how rankings change. Values are normalized
        to a 0-100 scale before weighting so indicators on different scales contribute equally.
      </p>

      <div className="space-y-2">
        {weights.map((w, idx) => {
          const meta = indicators.find((i) => i.id === w.indicatorId);
          return (
            <div key={w.indicatorId} className="flex items-center gap-2">
              <span className="text-[10px] text-ink w-28 truncate">{meta?.name}</span>
              <input
                type="range"
                min={0}
                max={100}
                value={w.weight}
                onChange={(e) => setWeight(idx, parseInt(e.target.value))}
                className="flex-1 h-1"
              />
              <span className="text-[10px] font-mono text-ink w-8 text-right">{w.weight}%</span>
              {weights.length > MIN_INDICATORS && (
                <button
                  onClick={() => removeIndicator(idx)}
                  className="text-muted hover:text-ink text-[10px]"
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
      </div>

      {availableIndicators.length > 0 && weights.length < MAX_INDICATORS && (
        <select
          value=""
          onChange={(e) => { if (e.target.value) addIndicator(e.target.value); }}
          className="w-full border border-dashed border-border bg-bg px-2 py-1.5 text-[10px] text-muted"
        >
          <option value="">+ Add indicator...</option>
          {availableIndicators.map((i) => (
            <option key={i.id} value={i.id}>{i.name}</option>
          ))}
        </select>
      )}

      <div className="text-[10px] text-muted">
        Total: <span className={totalWeight === 100 ? "text-ink font-semibold" : "text-red-600"}>
          {totalWeight}%
        </span>
        {totalWeight !== 100 && " (weights should sum to 100%)"}
      </div>

      <div className="border-t border-border pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-2">Rankings</p>
        <div className="space-y-1">
          {rankings.map((r, idx) => (
            <div key={r.country.id} className="flex items-center gap-2 text-xs">
              <span className="text-muted w-4 text-right">{idx + 1}.</span>
              <span className="w-5">{r.country.flag}</span>
              <span className="text-ink flex-1">{r.country.name}</span>
              <div className="w-20 h-1.5 bg-surface">
                <div
                  className="h-full bg-accent"
                  style={{ width: `${r.score}%` }}
                />
              </div>
              <span className="font-mono font-semibold text-ink w-10 text-right">{r.score}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-accent/10 border border-accent/30 p-2 text-[10px] text-ink">
        Rankings depend on which values and indicators we prioritize. Different weightings produce
        different outcomes. This is a demonstration of that principle.
      </div>
    </div>
  );
}
