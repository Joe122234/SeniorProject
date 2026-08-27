"use client";

import { useMemo } from "react";
import { getCountryById } from "@/data/datalab/countries";
import { indicators, getIndicatorById } from "@/data/datalab/indicators";
import { getObservations } from "@/data/datalab/observations";
import { getIndicatorStats, getCountryPercentileRank } from "@/lib/datalab-utils";

interface CountryExplainerProps {
  countryId: string;
  xIndicator: string;
  yIndicator: string;
  year: number;
}

export function CountryExplainer({ countryId, xIndicator, yIndicator, year }: CountryExplainerProps) {
  const explanation = useMemo(() => {
    const country = getCountryById(countryId);
    if (!country) return null;

    const xMeta = getIndicatorById(xIndicator);
    const yMeta = getIndicatorById(yIndicator);
    if (!xMeta || !yMeta) return null;

    const xObs = getObservations({ indicatorId: xIndicator, year, countryId })[0];
    const yObs = getObservations({ indicatorId: yIndicator, year, countryId })[0];
    if (!xObs || !yObs) return null;

    const xStats = getIndicatorStats(xIndicator, year);
    const yStats = getIndicatorStats(yIndicator, year);
    if (!xStats || !yStats) return null;

    const xRank = getCountryPercentileRank(xIndicator, countryId, year);
    const yRank = getCountryPercentileRank(yIndicator, countryId, year);

    // Determine quadrant
    const xAbove = xObs.value >= xStats.mean;
    const yAbove = yObs.value >= yStats.mean;
    let quadrant: string;
    if (xAbove && yAbove) quadrant = "upper-right";
    else if (!xAbove && yAbove) quadrant = "upper-left";
    else if (xAbove && !yAbove) quadrant = "lower-right";
    else quadrant = "lower-left";

    // Get driving factors (other indicators with biggest deviation from median)
    const otherIndicators = indicators
      .filter((i) => i.id !== xIndicator && i.id !== yIndicator);
    const factors: Array<{ indicator: string; value: number; median: number; direction: "above" | "below" }> = [];

    for (const ind of otherIndicators) {
      const obs = getObservations({ indicatorId: ind.id, year, countryId })[0];
      if (!obs) continue;
      const allValues = getObservations({ indicatorId: ind.id, year }).map((o) => o.value);
      if (allValues.length < 3) continue;
      const sorted = [...allValues].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      factors.push({
        indicator: ind.id,
        value: obs.value,
        median,
        direction: obs.value >= median ? "above" : "below",
      });
    }

    const topFactors = factors
      .sort((a, b) => Math.abs(b.value - b.median) - Math.abs(a.value - a.median))
      .slice(0, 3);

    return {
      country,
      xMeta,
      yMeta,
      xValue: xObs.value,
      yValue: yObs.value,
      xMean: xStats.mean,
      yMean: yStats.mean,
      xRank,
      yRank,
      quadrant,
      topFactors,
    };
  }, [countryId, xIndicator, yIndicator, year]);

  if (!explanation) return null;

  const { country, xMeta, yMeta, xValue, yValue, xMean, yMean, xRank, yRank, quadrant, topFactors } = explanation;

  const quadrantLabel: Record<string, string> = {
    "upper-right": "high on both axes",
    "upper-left": "low on X, high on Y",
    "lower-right": "high on X, low on Y",
    "lower-left": "low on both axes",
  };

  return (
    <div className="border border-border bg-bg p-4 space-y-3">
      <h3 className="font-[family-name:var(--font-display)] text-xs font-semibold text-ink">
        Why is {country.name} here?
      </h3>

      <div className="text-[10px] text-ink leading-relaxed space-y-1.5">
        <p>
          <span className="font-semibold">{country.name}</span> ranks <span className="font-semibold">#{xRank !== null ? 10 - xRank : "?"}</span> on {xMeta.name} ({xValue}, {xValue >= xMean ? "above" : "below"} mean {xMean}) and <span className="font-semibold">#{yRank !== null ? 10 - yRank : "?"}</span> on {yMeta.name} ({yValue}, {yValue >= yMean ? "above" : "below"} mean {yMean}), placing it in the <span className="font-semibold">{quadrant}</span> quadrant — {quadrantLabel[quadrant]}.
        </p>
      </div>

      {topFactors.length > 0 && (
        <div className="border-t border-border pt-2">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-muted mb-1">
            Other distinguishing factors
          </p>
          <ul className="space-y-1">
            {topFactors.map((f) => {
              const meta = getIndicatorById(f.indicator);
              const gap = Math.abs(f.value - f.median).toFixed(1);
              return (
                <li key={f.indicator} className="text-[10px] text-ink leading-relaxed">
                  <span className="font-semibold">{meta?.name}</span>
                  {" — "}
                  <span className={f.direction === "above" ? "text-ink" : "text-muted"}>
                    {f.direction === "above" ? "▲" : "▼"} {f.value}
                  </span>
                  {" "}
                  <span className="text-muted">
                    ({f.direction === "above" ? "+" : "-"}{gap} from median)
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="text-[9px] text-muted italic">
        Position is determined by {xMeta.name} (X axis) and {yMeta.name} (Y axis).
        Other factors show what else distinguishes this country from its peers.
      </p>
    </div>
  );
}
