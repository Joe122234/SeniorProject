"use client";

import { useState } from "react";
import { getIndicatorById } from "@/data/datalab/indicators";
import { getSourceById } from "@/data/datalab/sources";

interface IndicatorInfoProps {
  indicatorId: string;
}

export function IndicatorInfo({ indicatorId }: IndicatorInfoProps) {
  const [open, setOpen] = useState(false);
  const indicator = getIndicatorById(indicatorId);
  const source = indicator ? getSourceById(
    indicator.sourceType === "original_research" ? "demo_asean_youth_survey" : "demo_world_bank"
  ) : null;

  if (!indicator) return null;

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="text-[10px] text-muted hover:text-ink transition-colors underline decoration-dotted"
        title="View methodology"
      >
        ℹ
      </button>
      {open && (
        <div className="absolute z-50 top-6 left-0 w-72 border border-border bg-bg p-4 shadow-lg space-y-2">
          <div className="flex items-start justify-between">
            <h4 className="font-[family-name:var(--font-source-serif)] text-sm font-semibold text-ink">
              {indicator.name}
            </h4>
            <button onClick={() => setOpen(false)} className="text-muted hover:text-ink text-xs">
              ✕
            </button>
          </div>
          <p className="text-xs text-muted leading-relaxed">{indicator.description}</p>
          <div className="space-y-1 text-[10px]">
            <div><span className="text-muted">Unit:</span> <span className="text-ink">{indicator.unit}</span></div>
            <div><span className="text-muted">Source:</span> <span className="text-ink">{indicator.sourceName}</span></div>
            <div><span className="text-muted">Type:</span> <span className="text-ink capitalize">{indicator.sourceType.replace("_", " ")}</span></div>
            <div><span className="text-muted">Years:</span> <span className="text-ink">{indicator.yearAvailableFrom}–{indicator.yearAvailableTo}</span></div>
            <div><span className="text-muted">Quality:</span> <span className="text-ink capitalize">{indicator.quality}</span></div>
          </div>
          <div className="border-t border-border pt-2">
            <p className="text-[10px] font-semibold text-muted mb-1">Methodology</p>
            <p className="text-[10px] text-muted leading-relaxed">{indicator.methodology}</p>
          </div>
          {source && (
            <div className="border-t border-border pt-2">
              <p className="text-[10px] font-semibold text-muted mb-1">Source</p>
              <p className="text-[10px] text-muted">{source.organization}</p>
              <p className="text-[10px] text-muted">Published: {source.publicationDate}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
