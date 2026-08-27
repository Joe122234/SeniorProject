"use client";

import { getCountryById } from "@/data/datalab/countries";
import { getIndicatorById, indicators } from "@/data/datalab/indicators";
import { observations } from "@/data/datalab/observations";
import { getDataCompleteness, datalabIdToExploreSlug } from "@/lib/datalab-utils";

interface CountryPanelProps {
  countryId: string;
  xIndicator: string;
  yIndicator: string;
  year: number;
  onClose: () => void;
  onInvestigate: (countryId: string) => void;
}

export function CountryPanel({
  countryId,
  xIndicator,
  yIndicator,
  year,
  onClose,
  onInvestigate,
}: CountryPanelProps) {
  const country = getCountryById(countryId);
  const xMeta = getIndicatorById(xIndicator);
  const yMeta = getIndicatorById(yIndicator);

  if (!country || !xMeta || !yMeta) return null;

  const xObs = observations.find(
    (o) => o.countryId === countryId && o.indicatorId === xIndicator && o.year === year
  );
  const yObs = observations.find(
    (o) => o.countryId === countryId && o.indicatorId === yIndicator && o.year === year
  );

  const completeness = getDataCompleteness(xIndicator);
  const countryCompleteness = completeness.find((c) => c.countryId === countryId);

  const snapshotIndicators = indicators
    .filter((i) => i.id !== xIndicator && i.id !== yIndicator)
    .slice(0, 4);

  return (
    <div className="border border-border bg-bg p-4 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-ink">
            {country.flag} {country.name}
          </h3>
          <p className="text-[10px] text-muted">
            {country.subregion === "mainland" ? "Mainland" : "Maritime"} · {country.income.replace("_", " ")} income · {year}
          </p>
        </div>
        <button onClick={onClose} className="text-muted hover:text-ink text-xs">
          ✕
        </button>
      </div>

      <div className="space-y-2">
        <div className="border-l-2 border-accent pl-3">
          <p className="text-[10px] text-muted">{xMeta.name}</p>
          <p className="text-lg font-bold text-ink font-mono">
            {xObs ? xObs.value : "—"} <span className="text-xs font-normal text-muted">{xMeta.unit}</span>
          </p>
        </div>
        <div className="border-l-2 border-ink pl-3">
          <p className="text-[10px] text-muted">{yMeta.name}</p>
          <p className="text-lg font-bold text-ink font-mono">
            {yObs ? yObs.value : "—"} <span className="text-xs font-normal text-muted">{yMeta.unit}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-border pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-2">Snapshot</p>
        <div className="space-y-1.5">
          {snapshotIndicators.map((ind) => {
            const obs = observations.find(
              (o) => o.countryId === countryId && o.indicatorId === ind.id && o.year === year
            );
            return (
              <div key={ind.id} className="flex items-center justify-between text-xs">
                <span className="text-muted">{ind.name}</span>
                <span className="font-mono font-semibold text-ink">
                  {obs ? obs.value : "—"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-border pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">Data Completeness</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-surface">
            <div
              className="h-full bg-accent"
              style={{ width: `${countryCompleteness?.percentage ?? 0}%` }}
            />
          </div>
          <span className="text-[10px] text-muted">
            {countryCompleteness?.filled}/{countryCompleteness?.total} years
          </span>
        </div>
      </div>

      <div className="border-t border-border pt-3 flex gap-2">
        <a
          href={`/explore/${datalabIdToExploreSlug(country.id)}`}
          className="flex-1 text-center border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink transition-colors"
        >
          Explore Country
        </a>
        <button
          onClick={() => onInvestigate(countryId)}
          className="flex-1 bg-ink text-bg px-3 py-1.5 text-xs font-semibold hover:bg-ink/90 transition-colors"
        >
          Investigate
        </button>
      </div>
    </div>
  );
}
