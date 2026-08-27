"use client";

import { useMemo } from "react";
import { getCountryById } from "@/data/datalab/countries";
import { getIndicatorById } from "@/data/datalab/indicators";
import { getObservations } from "@/data/datalab/observations";

interface CompareBarProps {
  pinnedCountries: string[];
  xIndicator: string;
  yIndicator: string;
  year: number;
  onUnpin: (countryId: string) => void;
  onClear: () => void;
}

export function CompareBar({ pinnedCountries, xIndicator, yIndicator, year, onUnpin, onClear }: CompareBarProps) {
  const comparison = useMemo(() => {
    if (pinnedCountries.length < 2) return null;

    const xMeta = getIndicatorById(xIndicator);
    const yMeta = getIndicatorById(yIndicator);

    return pinnedCountries.map((id) => {
      const country = getCountryById(id);
      const xObs = getObservations({ indicatorId: xIndicator, year, countryId: id })[0];
      const yObs = getObservations({ indicatorId: yIndicator, year, countryId: id })[0];
      const xPrev = getObservations({ indicatorId: xIndicator, year: year - 1, countryId: id })[0];
      const yPrev = getObservations({ indicatorId: yIndicator, year: year - 1, countryId: id })[0];

      return {
        id,
        country,
        xValue: xObs?.value ?? null,
        yValue: yObs?.value ?? null,
        xChange: xObs && xPrev ? xObs.value - xPrev.value : null,
        yChange: yObs && yPrev ? yObs.value - yPrev.value : null,
      };
    });
  }, [pinnedCountries, xIndicator, yIndicator, year]);

  const xMeta = getIndicatorById(xIndicator);
  const yMeta = getIndicatorById(yIndicator);

  if (pinnedCountries.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">Pinned:</span>
        {pinnedCountries.map((id) => {
          const country = getCountryById(id);
          return (
            <span
              key={id}
              className="inline-flex items-center gap-1 border border-ink bg-ink text-bg px-2 py-0.5 text-xs"
            >
              {country?.flag} {country?.name}
              <button
                onClick={() => onUnpin(id)}
                className="ml-1 text-bg/60 hover:text-bg text-[10px]"
              >
                ✕
              </button>
            </span>
          );
        })}
        <button
          onClick={onClear}
          className="text-[10px] text-muted hover:text-ink underline"
        >
          Clear all
        </button>
      </div>

      {comparison && comparison.length >= 2 && (
        <div className="border border-border overflow-x-auto">
          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-b border-border bg-surface">
                <th className="px-2 py-1.5 text-left font-semibold text-ink">Country</th>
                <th className="px-2 py-1.5 text-right font-semibold text-ink">{xMeta?.name ?? "X"}</th>
                <th className="px-2 py-1.5 text-right font-semibold text-ink">YoY</th>
                <th className="px-2 py-1.5 text-right font-semibold text-ink">{yMeta?.name ?? "Y"}</th>
                <th className="px-2 py-1.5 text-right font-semibold text-ink">YoY</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.id} className="border-b border-border">
                  <td className="px-2 py-1.5 font-medium text-ink">{row.country?.flag} {row.country?.name}</td>
                  <td className="px-2 py-1.5 text-right font-mono text-ink">{row.xValue ?? "—"}</td>
                  <td className="px-2 py-1.5 text-right font-mono">
                    {row.xChange !== null ? (
                      <span className={row.xChange > 0 ? "text-ink" : row.xChange < 0 ? "text-muted" : ""}>
                        {row.xChange > 0 ? "▲" : row.xChange < 0 ? "▼" : "—"}
                        {Math.abs(row.xChange).toFixed(1)}
                      </span>
                    ) : "—"}
                  </td>
                  <td className="px-2 py-1.5 text-right font-mono text-ink">{row.yValue ?? "—"}</td>
                  <td className="px-2 py-1.5 text-right font-mono">
                    {row.yChange !== null ? (
                      <span className={row.yChange > 0 ? "text-ink" : row.yChange < 0 ? "text-muted" : ""}>
                        {row.yChange > 0 ? "▲" : row.yChange < 0 ? "▼" : "—"}
                        {Math.abs(row.yChange).toFixed(1)}
                      </span>
                    ) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
