"use client";

import { useState } from "react";
import { datalabCountries } from "@/data/datalab/countries";
import { indicatorCategories } from "@/data/datalab/indicators";
import { cn } from "@/lib/utils";
import type { FilterState, AseanSubregion, IncomeCategory, IndicatorCategory, DataSourceType } from "@/types/datalab";

interface FilterDrawerProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function FilterDrawer({ filters, onFiltersChange }: FilterDrawerProps) {
  const [open, setOpen] = useState(false);

  const toggle = <T extends string>(arr: T[], val: T): T[] =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink transition-colors"
      >
        Filters {Object.values(filters).flat().length > 0 && (
          <span className="ml-1 bg-accent text-ink px-1.5 py-0.5 text-[9px]">
            {Object.values(filters).flat().length}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/20" onClick={() => setOpen(false)} />
          <div className="relative ml-auto w-80 bg-bg border-l border-border h-full overflow-y-auto p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">Filters</h3>
              <button onClick={() => setOpen(false)} className="text-muted hover:text-ink">✕</button>
            </div>

            {/* Countries */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-2">Countries</p>
              <div className="flex flex-wrap gap-1">
                {datalabCountries.map((c) => (
                  <button
                    key={c.id}
                    onClick={() =>
                      onFiltersChange({ ...filters, countries: toggle(filters.countries, c.id) })
                    }
                    className={cn(
                      "px-2 py-1 text-[10px] border transition-colors",
                      filters.countries.includes(c.id)
                        ? "bg-ink text-bg border-ink"
                        : "border-border text-ink hover:border-ink"
                    )}
                  >
                    {c.flag} {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Subregion */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-2">Subregion</p>
              <div className="flex gap-1">
                {(["mainland", "maritime"] as AseanSubregion[]).map((s) => (
                  <button
                    key={s}
                    onClick={() =>
                      onFiltersChange({ ...filters, subregions: toggle(filters.subregions, s) })
                    }
                    className={cn(
                      "px-2 py-1 text-[10px] border capitalize transition-colors",
                      filters.subregions.includes(s)
                        ? "bg-ink text-bg border-ink"
                        : "border-border text-ink hover:border-ink"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Income */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-2">Income</p>
              <div className="flex flex-wrap gap-1">
                {(["high", "upper_middle", "lower_middle", "low"] as IncomeCategory[]).map((inc) => (
                  <button
                    key={inc}
                    onClick={() =>
                      onFiltersChange({ ...filters, incomeCategories: toggle(filters.incomeCategories, inc) })
                    }
                    className={cn(
                      "px-2 py-1 text-[10px] border capitalize transition-colors",
                      filters.incomeCategories.includes(inc)
                        ? "bg-ink text-bg border-ink"
                        : "border-border text-ink hover:border-ink"
                    )}
                  >
                    {inc.replace("_", " ")}
                  </button>
                ))}
              </div>
            </div>

            {/* Indicator Category */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-2">Indicator Category</p>
              <div className="flex flex-wrap gap-1">
                {indicatorCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() =>
                      onFiltersChange({
                        ...filters,
                        indicatorCategories: toggle(filters.indicatorCategories, cat.id),
                      })
                    }
                    className={cn(
                      "px-2 py-1 text-[10px] border transition-colors",
                      filters.indicatorCategories.includes(cat.id)
                        ? "bg-ink text-bg border-ink"
                        : "border-border text-ink hover:border-ink"
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Source Type */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-2">Source</p>
              <div className="flex gap-1">
                {(["original_research", "external"] as DataSourceType[]).map((st) => (
                  <button
                    key={st}
                    onClick={() =>
                      onFiltersChange({ ...filters, sourceTypes: toggle(filters.sourceTypes, st) })
                    }
                    className={cn(
                      "px-2 py-1 text-[10px] border transition-colors",
                      filters.sourceTypes.includes(st)
                        ? "bg-ink text-bg border-ink"
                        : "border-border text-ink hover:border-ink"
                    )}
                  >
                    {st === "original_research" ? "Original Research" : "External Data"}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={() =>
                onFiltersChange({
                  countries: [],
                  subregions: [],
                  incomeCategories: [],
                  indicatorCategories: [],
                  sourceTypes: [],
                })
              }
              className="w-full border border-border px-3 py-1.5 text-xs text-muted hover:border-ink hover:text-ink transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        </div>
      )}
    </>
  );
}
