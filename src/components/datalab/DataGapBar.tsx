"use client";

import { useMemo } from "react";
import { getDataCompleteness } from "@/lib/datalab-utils";
import { getCountryById } from "@/data/datalab/countries";
import { getIndicatorById } from "@/data/datalab/indicators";

interface DataGapBarProps {
  indicatorId: string;
  yIndicatorId?: string;
}

export function DataGapBar({ indicatorId, yIndicatorId }: DataGapBarProps) {
  const xCompleteness = useMemo(() => getDataCompleteness(indicatorId), [indicatorId]);
  const yCompleteness = useMemo(
    () => yIndicatorId ? getDataCompleteness(yIndicatorId) : null,
    [yIndicatorId]
  );

  const xMeta = getIndicatorById(indicatorId);
  const yMeta = yIndicatorId ? getIndicatorById(yIndicatorId) : null;

  const totalMissingX = xCompleteness.reduce((s, c) => s + c.missingYears.length, 0);
  const totalMissingY = yCompleteness?.reduce((s, c) => s + c.missingYears.length, 0) ?? 0;

  return (
    <div className="border border-border bg-bg p-4 space-y-4">
      <h4 className="text-[10px] font-semibold uppercase tracking-wider text-muted">
        Data Availability
      </h4>

      {/* X-axis indicator */}
      <div>
        <p className="text-[9px] text-muted mb-1.5">
          {xMeta?.name ?? "X axis"} — {totalMissingX} missing observations
        </p>
        <div className="space-y-1">
          {xCompleteness.map((c) => {
            const country = getCountryById(c.countryId);
            return (
              <div key={c.countryId} className="flex items-center gap-1.5">
                <span className="text-[10px] w-5 text-right">{country?.flag}</span>
                <div className="flex-1 h-1.5 bg-surface">
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${c.percentage}%`,
                      backgroundColor: c.percentage >= 80 ? "#000022" : c.percentage >= 50 ? "#EABA6B" : "#D1D5DB",
                    }}
                  />
                </div>
                <span className="text-[8px] text-muted w-6 text-right">{c.percentage}%</span>
                {c.missingYears.length > 0 && (
                  <span className="text-[7px] text-muted" title={`Missing: ${c.missingYears.join(", ")}`}>
                    ({c.missingYears.length} gap{c.missingYears.length > 1 ? "s" : ""})
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Y-axis indicator */}
      {yCompleteness && yMeta && (
        <div className="border-t border-border pt-3">
          <p className="text-[9px] text-muted mb-1.5">
            {yMeta.name} — {totalMissingY} missing observations
          </p>
          <div className="space-y-1">
            {yCompleteness.map((c) => {
              const country = getCountryById(c.countryId);
              return (
                <div key={c.countryId} className="flex items-center gap-1.5">
                  <span className="text-[10px] w-5 text-right">{country?.flag}</span>
                  <div className="flex-1 h-1.5 bg-surface">
                    <div
                      className="h-full transition-all"
                      style={{
                        width: `${c.percentage}%`,
                        backgroundColor: c.percentage >= 80 ? "#000022" : c.percentage >= 50 ? "#EABA6B" : "#D1D5DB",
                      }}
                    />
                  </div>
                  <span className="text-[8px] text-muted w-6 text-right">{c.percentage}%</span>
                  {c.missingYears.length > 0 && (
                    <span className="text-[7px] text-muted" title={`Missing: ${c.missingYears.join(", ")}`}>
                      ({c.missingYears.length} gap{c.missingYears.length > 1 ? "s" : ""})
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <p className="text-[9px] text-muted leading-relaxed">
        Missing data does not necessarily indicate poor performance. It indicates limited available data
        for that country in that year.
      </p>
    </div>
  );
}
