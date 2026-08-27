"use client";

import { useState, useMemo } from "react";
import { indicators } from "@/data/datalab/indicators";
import { findCountriesMeetingCriteria, findCountriesByPercentile } from "@/lib/datalab-utils";
import { getCountryById } from "@/data/datalab/countries";

interface FindPatternsProps {
  year: number;
  onHighlight: (countryIds: string[]) => void;
  onCountrySelect?: (countryId: string) => void;
}

type PercentileOption = { label: string; value: number; direction: "above" | "below" };

const percentileOptions: PercentileOption[] = [
  { label: "Top 25%", value: 25, direction: "above" },
  { label: "Top 33%", value: 33, direction: "above" },
  { label: "Above Median", value: 50, direction: "above" },
  { label: "Below Median", value: 50, direction: "below" },
  { label: "Bottom 33%", value: 33, direction: "below" },
  { label: "Bottom 25%", value: 25, direction: "below" },
];

export function FindPatterns({ year, onHighlight, onCountrySelect }: FindPatternsProps) {
  const [fieldA, setFieldA] = useState(indicators[0].id);
  const [opA, setOpA] = useState<PercentileOption>(percentileOptions[0]);
  const [fieldB, setFieldB] = useState(indicators[1].id);
  const [opB, setOpB] = useState<PercentileOption>(percentileOptions[4]);
  const [results, setResults] = useState<string[]>([]);

  const runQuery = () => {
    const matchedA = findCountriesByPercentile(fieldA, year, opA.value, opA.direction);
    const matchedB = findCountriesByPercentile(fieldB, year, opB.value, opB.direction);
    const matched = matchedA.filter((id) => matchedB.includes(id));
    setResults(matched);
    onHighlight(matched);
  };

  return (
    <div className="border border-border bg-bg p-4 space-y-3">
      <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-ink">
        Find Patterns
      </h3>
      <p className="text-[10px] text-muted">
        Show countries where [variable A] is [percentile] and [variable B] is [percentile].
      </p>

      <div className="grid grid-cols-5 gap-1 items-end text-xs">
        <div className="col-span-2">
          <select
            value={fieldA}
            onChange={(e) => setFieldA(e.target.value)}
            className="w-full border border-border bg-bg px-2 py-1.5 text-[10px]"
          >
            {indicators.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <select
            value={JSON.stringify(opA)}
            onChange={(e) => setOpA(JSON.parse(e.target.value))}
            className="w-full border border-border bg-bg px-2 py-1.5 text-[10px]"
          >
            {percentileOptions.map((opt) => (
              <option key={opt.label} value={JSON.stringify(opt)}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div />
      </div>

      <div className="text-center text-[10px] text-muted">and</div>

      <div className="grid grid-cols-5 gap-1 items-end text-xs">
        <div className="col-span-2">
          <select
            value={fieldB}
            onChange={(e) => setFieldB(e.target.value)}
            className="w-full border border-border bg-bg px-2 py-1.5 text-[10px]"
          >
            {indicators.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <select
            value={JSON.stringify(opB)}
            onChange={(e) => setOpB(JSON.parse(e.target.value))}
            className="w-full border border-border bg-bg px-2 py-1.5 text-[10px]"
          >
            {percentileOptions.map((opt) => (
              <option key={opt.label} value={JSON.stringify(opt)}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div>
          <button
            onClick={runQuery}
            className="w-full bg-ink text-bg px-2 py-1.5 text-[10px] font-semibold hover:bg-ink/90"
          >
            Find
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {results.map((id) => {
            const c = getCountryById(id);
            return (
              <button
                key={id}
                onClick={() => onCountrySelect?.(id)}
                className="bg-surface px-2 py-0.5 text-[10px] text-ink hover:bg-ink hover:text-bg transition-colors"
              >
                {c?.flag} {c?.name}
              </button>
            );
          })}
        </div>
      )}
      {results.length === 0 && (
        <p className="text-[10px] text-muted">No matching countries found for this combination.</p>
      )}
    </div>
  );
}
