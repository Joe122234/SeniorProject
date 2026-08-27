"use client";

import { useMemo, useState } from "react";
import { indicators } from "@/data/datalab/indicators";
import { detectOutliers, getIndicatorStats } from "@/lib/datalab-utils";
import { getCountryById } from "@/data/datalab/countries";

interface OutlierDetectionProps {
  year: number;
  onCountrySelect?: (countryId: string) => void;
}

export function OutlierDetection({ year, onCountrySelect }: OutlierDetectionProps) {
  const [selectedIndicator, setSelectedIndicator] = useState(indicators[0].id);
  const [threshold, setThreshold] = useState(1.5);

  const outliers = useMemo(
    () => detectOutliers(selectedIndicator, year, threshold),
    [selectedIndicator, year, threshold]
  );

  const stats = useMemo(
    () => getIndicatorStats(selectedIndicator, year),
    [selectedIndicator, year]
  );

  return (
    <div className="border border-border bg-bg p-4 space-y-3">
      <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-ink">
        Outliers
      </h3>

      <select
        value={selectedIndicator}
        onChange={(e) => setSelectedIndicator(e.target.value)}
        className="w-full border border-border bg-bg px-2 py-1.5 text-xs text-ink"
      >
        {indicators.map((i) => (
          <option key={i.id} value={i.id}>{i.name}</option>
        ))}
      </select>

      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] text-muted">
          <span>Z-score threshold</span>
          <span className="font-mono text-ink">{threshold.toFixed(1)}</span>
        </div>
        <input
          type="range"
          min={1.0}
          max={3.0}
          step={0.1}
          value={threshold}
          onChange={(e) => setThreshold(parseFloat(e.target.value))}
          className="w-full h-1"
        />
        <div className="flex justify-between text-[8px] text-muted">
          <span>1.0 (sensitive)</span>
          <span>3.0 (strict)</span>
        </div>
      </div>

      {stats && stats.n < 5 && (
        <div className="bg-accent/10 border border-accent/30 p-2 text-[10px] text-ink">
          <strong>Warning:</strong> Only {stats.n} countries have data for this indicator in {year}. Outlier detection may be unreliable.
        </div>
      )}

      {stats && (
        <div className="border border-border p-2 text-[10px] space-y-1">
          <div className="flex justify-between"><span className="text-muted">Mean</span><span className="font-mono text-ink">{stats.mean}</span></div>
          <div className="flex justify-between"><span className="text-muted">Median</span><span className="font-mono text-ink">{stats.median}</span></div>
          <div className="flex justify-between"><span className="text-muted">Range</span><span className="font-mono text-ink">{stats.min}–{stats.max}</span></div>
          <div className="flex justify-between"><span className="text-muted">n</span><span className="font-mono text-ink">{stats.n}</span></div>
        </div>
      )}

      {outliers.length > 0 ? (
        <div className="space-y-2">
          {outliers.map((o) => (
            <div
              key={o.countryId}
              onClick={() => onCountrySelect?.(o.countryId)}
              className="border border-border p-2 text-xs cursor-pointer hover:border-ink transition-colors"
            >
              <p className="leading-relaxed text-muted">{o.explanation}</p>
              <p className="text-[9px] text-muted mt-1">
                Value: {o.value} · Expected: {o.expectedRange[0]}–{o.expectedRange[1]} · z-score: {o.deviation}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[10px] text-muted">
          No significant outliers detected for this indicator and year at the {threshold.toFixed(1)} threshold.
        </p>
      )}

      <p className="text-[9px] text-muted leading-relaxed">
        Outlier detection uses z-scores. Countries are flagged as statistically
        unusual relative to the selected group — not as &ldquo;good&rdquo; or &ldquo;bad&rdquo;.
      </p>
    </div>
  );
}
