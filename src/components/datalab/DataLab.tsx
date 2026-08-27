"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DemoBanner } from "./DemoBanner";
import { VariableSelector } from "./VariableSelector";
import { TimeController } from "./TimeController";
import { BubbleChart } from "./BubbleChart";
import { CountryPanel } from "./CountryPanel";
import { IndicatorInfo } from "./IndicatorInfo";
import { DataGapBar } from "./DataGapBar";
import { FilterDrawer } from "./FilterDrawer";
import { CompareBar } from "./CompareBar";
import { DataTable } from "./DataTable";
import { CorrelationLab } from "./CorrelationLab";
import { FindPatterns } from "./FindPatterns";
import { OutlierDetection } from "./OutlierDetection";
import { CustomIndex } from "./CustomIndex";
import { ExportControls } from "./ExportControls";
import { CountryExplainer } from "./CountryExplainer";
import { AiInsights } from "./AiInsights";
import { NlQueryBar } from "./NlQueryBar";
import { cn } from "@/lib/utils";
import { datalabCountries } from "@/data/datalab/countries";
import { datalabIdToExploreSlug } from "@/lib/datalab-utils";
import type { FilterState } from "@/types/datalab";

type RightPanel = "country" | "correlation" | "patterns" | "outliers" | "index" | "gaps" | "table";

export function DataLab() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [xIndicator, setXIndicator] = useState(searchParams.get("x") || "legal_literacy");
  const [yIndicator, setYIndicator] = useState(searchParams.get("y") || "entrepreneurship_confidence");
  const [sizeType, setSizeType] = useState(searchParams.get("size") || "youth_population");
  const [colorType, setColorType] = useState(searchParams.get("color") || "country");
  const [year, setYear] = useState(parseInt(searchParams.get("year") || "2026"));
  const [selectedCountries, setSelectedCountries] = useState<string[]>(
    searchParams.get("selected")?.split(",").filter(Boolean) || []
  );
  const [pinnedCountries, setPinnedCountries] = useState<string[]>(
    searchParams.get("pinned")?.split(",").filter(Boolean) || []
  );
  const [showTrails, setShowTrails] = useState(false);
  const [rightPanel, setRightPanel] = useState<RightPanel>("country");
  const [showTable, setShowTable] = useState(false);
  const [mobileToolPanel, setMobileToolPanel] = useState<RightPanel | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    countries: [],
    subregions: [],
    incomeCategories: [],
    indicatorCategories: [],
    sourceTypes: [],
  });

  const urlState = useMemo(() => {
    const params = new URLSearchParams();
    params.set("x", xIndicator);
    params.set("y", yIndicator);
    params.set("size", sizeType);
    params.set("color", colorType);
    params.set("year", String(year));
    if (pinnedCountries.length) params.set("pinned", pinnedCountries.join(","));
    if (selectedCountries.length) params.set("selected", selectedCountries.join(","));
    return params.toString();
  }, [xIndicator, yIndicator, sizeType, colorType, year, pinnedCountries, selectedCountries]);

  useEffect(() => {
    router.replace(`/data/lab?${urlState}`, { scroll: false });
  }, [urlState, router]);

  const filteredCountryIds = useMemo(() => {
    const hasFilters = filters.countries.length > 0 || filters.subregions.length > 0 || filters.incomeCategories.length > 0;
    if (!hasFilters) return undefined;
    return datalabCountries
      .filter((c) =>
        (filters.countries.length === 0 || filters.countries.includes(c.id)) &&
        (filters.subregions.length === 0 || filters.subregions.includes(c.subregion)) &&
        (filters.incomeCategories.length === 0 || filters.incomeCategories.includes(c.income))
      )
      .map((c) => c.id);
  }, [filters]);

  const handleCountrySelect = useCallback((countryId: string) => {
    setSelectedCountries((prev) =>
      prev.includes(countryId) ? prev.filter((id) => id !== countryId) : [...prev, countryId]
    );
    setRightPanel("country");
  }, []);

  const handleCountryPin = useCallback((countryId: string) => {
    setPinnedCountries((prev) =>
      prev.includes(countryId) ? prev.filter((id) => id !== countryId) : [...prev, countryId]
    );
  }, []);

  const handleInvestigate = useCallback((countryId: string) => {
    window.location.href = `/explore/${datalabIdToExploreSlug(countryId)}`;
  }, []);

  const activeCountry = selectedCountries[0] || pinnedCountries[0];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT" || (e.target as HTMLElement).tagName === "SELECT") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setYear((prev) => {
          const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
          const idx = years.indexOf(prev);
          return idx > 0 ? years[idx - 1] : prev;
        });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setYear((prev) => {
          const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
          const idx = years.indexOf(prev);
          return idx < years.length - 1 ? years[idx + 1] : prev;
        });
      } else if (e.key === "Escape") {
        setSelectedCountries([]);
        setMobileToolPanel(null);
      } else if (e.key === "1") {
        setRightPanel("correlation");
        setMobileToolPanel("correlation");
      } else if (e.key === "2") {
        setRightPanel("patterns");
        setMobileToolPanel("patterns");
      } else if (e.key === "3") {
        setRightPanel("outliers");
        setMobileToolPanel("outliers");
      } else if (e.key === "4") {
        setRightPanel("index");
        setMobileToolPanel("index");
      } else if (e.key === "5") {
        setRightPanel("table");
        setMobileToolPanel("table");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
      <DemoBanner />

      <div className="mt-4 mb-4 flex items-start justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-ink">
            ASEAN Youth Data Lab
          </h1>
          <p className="text-xs text-muted mt-1">
            Explore relationships between youth, law, politics, and economics across ASEAN.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ExportControls
            xIndicator={xIndicator}
            yIndicator={yIndicator}
            sizeType={sizeType}
            year={year}
            urlState={urlState}
          />
        </div>
      </div>

      <CompareBar
        pinnedCountries={pinnedCountries}
        xIndicator={xIndicator}
        yIndicator={yIndicator}
        year={year}
        onUnpin={(id) => setPinnedCountries((prev) => prev.filter((p) => p !== id))}
        onClear={() => setPinnedCountries([])}
      />

      <div className="mt-4 flex gap-4">
        {/* LEFT: Controls */}
        <div className="w-52 shrink-0 space-y-4 hidden lg:block">
          <VariableSelector
            xIndicator={xIndicator}
            yIndicator={yIndicator}
            sizeType={sizeType}
            colorType={colorType}
            onXChange={setXIndicator}
            onYChange={setYIndicator}
            onSizeChange={setSizeType}
            onColorChange={setColorType}
          />

          <div className="flex items-center justify-between">
            <label className="text-[10px] text-muted flex items-center gap-1">
              <input
                type="checkbox"
                checked={showTrails}
                onChange={(e) => setShowTrails(e.target.checked)}
                className="w-3 h-3"
              />
              Show trails
            </label>
            <FilterDrawer filters={filters} onFiltersChange={setFilters} />
          </div>

          <div className="space-y-1">
            {([
              { id: "correlation" as const, label: "Correlation Lab" },
              { id: "patterns" as const, label: "Find Patterns" },
              { id: "outliers" as const, label: "Outliers" },
              { id: "index" as const, label: "Build Your Index" },
              { id: "gaps" as const, label: "Data Gaps" },
              { id: "table" as const, label: "View as Table" },
            ]).map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  if (tool.id === "table") {
                    setShowTable(!showTable);
                  } else {
                    setRightPanel(tool.id);
                  }
                }}
                className={cn(
                  "w-full text-left px-2 py-1.5 text-[10px] border transition-colors",
                  rightPanel === tool.id || (tool.id === "table" && showTable)
                    ? "bg-ink text-bg border-ink"
                    : "border-border text-ink hover:border-ink"
                )}
              >
                {tool.label}
              </button>
            ))}
          </div>
        </div>

        {/* CENTER: Visualization */}
        <div className="flex-1 min-w-0">
          <div className="lg:hidden mb-4 space-y-3">
            <VariableSelector
              xIndicator={xIndicator}
              yIndicator={yIndicator}
              sizeType={sizeType}
              colorType={colorType}
              onXChange={setXIndicator}
              onYChange={setYIndicator}
              onSizeChange={setSizeType}
              onColorChange={setColorType}
            />
          </div>

          <NlQueryBar
            xIndicator={xIndicator}
            yIndicator={yIndicator}
            year={year}
            onHighlight={setSelectedCountries}
          />

          <div className="border border-border bg-bg" style={{ height: 500 }}>
            <BubbleChart
              xIndicator={xIndicator}
              yIndicator={yIndicator}
              sizeType={sizeType}
              colorType={colorType}
              year={year}
              selectedCountries={selectedCountries}
              pinnedCountries={pinnedCountries}
              showTrails={showTrails}
              countryFilter={filteredCountryIds}
              sourceTypes={filters.sourceTypes.length > 0 ? filters.sourceTypes : undefined}
              onCountrySelect={handleCountrySelect}
              onCountryPin={handleCountryPin}
            />
          </div>

          <div className="mt-3">
            <TimeController year={year} onYearChange={setYear} />
          </div>

          <div className="mt-2 flex items-center justify-between text-[10px] text-muted">
            <span className="flex items-center gap-1">
              X: {xIndicator.replace(/_/g, " ")}
              <IndicatorInfo indicatorId={xIndicator} />
            </span>
            <span className="flex items-center gap-1">
              Y: {yIndicator.replace(/_/g, " ")}
              <IndicatorInfo indicatorId={yIndicator} />
            </span>
          </div>

          {showTable && (
            <div className="mt-4">
              <DataTable
                xIndicator={xIndicator}
                yIndicator={yIndicator}
                sizeType={sizeType}
                year={year}
              />
            </div>
          )}
        </div>

        {/* RIGHT: Info panel */}
        <div className="w-72 shrink-0 space-y-4 hidden lg:block">
          {rightPanel === "correlation" && <CorrelationLab year={year} />}
          {rightPanel === "patterns" && (
            <FindPatterns year={year} onHighlight={setSelectedCountries} onCountrySelect={handleCountrySelect} />
          )}
          {rightPanel === "outliers" && <OutlierDetection year={year} onCountrySelect={handleCountrySelect} />}
          {rightPanel === "index" && <CustomIndex year={year} />}
          {rightPanel === "gaps" && <DataGapBar indicatorId={xIndicator} yIndicatorId={yIndicator} />}
          {rightPanel === "table" && (
            <DataTable
              xIndicator={xIndicator}
              yIndicator={yIndicator}
              sizeType={sizeType}
              year={year}
            />
          )}

          {rightPanel === "country" && activeCountry && (
            <CountryPanel
              countryId={activeCountry}
              xIndicator={xIndicator}
              yIndicator={yIndicator}
              year={year}
              onClose={() => setSelectedCountries([])}
              onInvestigate={handleInvestigate}
            />
          )}

          {rightPanel === "country" && !activeCountry && (
            <div className="border border-border bg-bg p-4 text-center">
              <p className="text-xs text-muted">
                Click a country bubble to see details.
              </p>
            </div>
          )}

          {activeCountry && (
            <CountryExplainer
              countryId={activeCountry}
              xIndicator={xIndicator}
              yIndicator={yIndicator}
              year={year}
            />
          )}

          <AiInsights
            xIndicator={xIndicator}
            yIndicator={yIndicator}
            year={year}
            selectedCountries={selectedCountries}
            pinnedCountries={pinnedCountries}
          />
        </div>
      </div>

      {/* Mobile bottom panels */}
      <div className="lg:hidden mt-6 space-y-4">
        <div className="flex gap-1 overflow-x-auto pb-2">
          {([
            { id: "correlation" as const, label: "Correlation" },
            { id: "patterns" as const, label: "Patterns" },
            { id: "outliers" as const, label: "Outliers" },
            { id: "index" as const, label: "Index" },
            { id: "table" as const, label: "Table" },
          ]).map((tool) => (
            <button
              key={tool.id}
              onClick={() => {
                if (tool.id === "table") {
                  setShowTable(!showTable);
                  setMobileToolPanel(null);
                } else {
                  setMobileToolPanel(mobileToolPanel === tool.id ? null : tool.id);
                }
              }}
              className={cn(
                "px-3 py-1.5 text-[10px] border whitespace-nowrap transition-colors",
                mobileToolPanel === tool.id || (tool.id === "table" && showTable)
                  ? "bg-ink text-bg border-ink"
                  : "border-border text-ink"
              )}
            >
              {tool.label}
            </button>
          ))}
        </div>

        {mobileToolPanel === "correlation" && <CorrelationLab year={year} />}
        {mobileToolPanel === "patterns" && <FindPatterns year={year} onHighlight={setSelectedCountries} onCountrySelect={handleCountrySelect} />}
        {mobileToolPanel === "outliers" && <OutlierDetection year={year} onCountrySelect={handleCountrySelect} />}
        {mobileToolPanel === "index" && <CustomIndex year={year} />}
        {mobileToolPanel === "table" && (
          <DataTable xIndicator={xIndicator} yIndicator={yIndicator} sizeType={sizeType} year={year} />
        )}

        {activeCountry && (
          <CountryPanel
            countryId={activeCountry}
            xIndicator={xIndicator}
            yIndicator={yIndicator}
            year={year}
            onClose={() => setSelectedCountries([])}
            onInvestigate={handleInvestigate}
          />
        )}
        <DataGapBar indicatorId={xIndicator} yIndicatorId={yIndicator} />
      </div>
    </div>
  );
}
