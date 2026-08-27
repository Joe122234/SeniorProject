"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { indicators } from "@/data/datalab/indicators";
import { getObservations } from "@/data/datalab/observations";
import { calculateCorrelation } from "@/lib/datalab-utils";
import { datalabCountries } from "@/data/datalab/countries";

const ECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

interface CorrelationLabProps {
  year: number;
}

export function CorrelationLab({ year }: CorrelationLabProps) {
  const [varA, setVarA] = useState(indicators[0].id);
  const [varB, setVarB] = useState(indicators[1].id);

  const result = useMemo(() => calculateCorrelation(varA, varB, year), [varA, varB, year]);

  const scatterOption = useMemo(() => {
    if (!result || result.significance === "insufficient") return null;

    const pairsA = getObservations({ indicatorId: varA, year });
    const pairsB = getObservations({ indicatorId: varB, year });

    const common = pairsA
      .map((a) => ({
        countryId: a.countryId,
        a: a.value,
        b: pairsB.find((b) => b.countryId === a.countryId)?.value,
      }))
      .filter((p): p is { countryId: string; a: number; b: number } => p.b !== undefined);

    if (common.length < 3) return null;

    const n = common.length;
    const meanA = common.reduce((s, p) => s + p.a, 0) / n;
    const meanB = common.reduce((s, p) => s + p.b, 0) / n;

    let num = 0, denA = 0;
    for (const p of common) {
      const dA = p.a - meanA;
      const dB = p.b - meanB;
      num += dA * dB;
      denA += dA * dA;
    }
    const slope = denA ? num / denA : 0;
    const intercept = meanB - slope * meanA;

    const xMin = Math.min(...common.map((p) => p.a));
    const xMax = Math.max(...common.map((p) => p.a));
    const pad = (xMax - xMin) * 0.1;

    return {
      grid: { left: 50, right: 20, top: 20, bottom: 40 },
      xAxis: {
        type: "value",
        axisLabel: { fontSize: 9, fontFamily: "IBM Plex Sans", color: "#6B7280" },
        splitLine: { lineStyle: { color: "#F0F0F0" } },
      },
      yAxis: {
        type: "value",
        axisLabel: { fontSize: 9, fontFamily: "IBM Plex Sans", color: "#6B7280" },
        splitLine: { lineStyle: { color: "#F0F0F0" } },
      },
      series: [
        {
          type: "scatter",
          data: common.map((p) => {
            const country = datalabCountries.find((c) => c.id === p.countryId);
            return {
              value: [p.a, p.b],
              name: country?.name ?? p.countryId,
              symbolSize: 12,
              itemStyle: { color: "#000022" },
              label: {
                show: true,
                formatter: country?.flag ?? "",
                position: "top",
                distance: 4,
                fontSize: 10,
              },
            };
          }),
        },
        {
          type: "line",
          data: [
            [xMin - pad, slope * (xMin - pad) + intercept],
            [xMax + pad, slope * (xMax + pad) + intercept],
          ],
          lineStyle: { color: "#EABA6B", width: 2, type: "solid" },
          symbol: "none",
          silent: true,
          z: 1,
        },
      ],
      tooltip: {
        trigger: "item",
        backgroundColor: "#FBFBFB",
        borderColor: "#D1D5DB",
        textStyle: { fontFamily: "IBM Plex Sans", fontSize: 11, color: "#000022" },
        formatter: (params: { name: string; value: number[]; seriesType: string }) => {
          if (params.seriesType === "line") return "";
          return `${params.name}: (${params.value[0]}, ${params.value[1]})`;
        },
      },
    };
  }, [result, varA, varB, year]);

  return (
    <div className="border border-border bg-bg p-4 space-y-4">
      <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-ink">
        Correlation Lab
      </h3>

      <div className="flex gap-3">
        <div className="flex-1">
          <label className="text-[10px] text-muted">Variable A</label>
          <select
            value={varA}
            onChange={(e) => setVarA(e.target.value)}
            className="mt-1 w-full border border-border bg-bg px-2 py-1.5 text-xs text-ink"
          >
            {indicators.map((i) => (
              <option key={i.id} value={i.id}>{i.name}</option>
            ))}
          </select>
        </div>
        <div className="flex items-end pb-0.5 text-muted text-xs">vs</div>
        <div className="flex-1">
          <label className="text-[10px] text-muted">Variable B</label>
          <select
            value={varB}
            onChange={(e) => setVarB(e.target.value)}
            className="mt-1 w-full border border-border bg-bg px-2 py-1.5 text-xs text-ink"
          >
            {indicators.map((i) => (
              <option key={i.id} value={i.id}>{i.name}</option>
            ))}
          </select>
        </div>
      </div>

      {result && (
        <div className="space-y-3">
          {result.sampleSize < 5 && (
            <div className="bg-accent/10 border border-accent/30 p-2 text-[10px] text-ink">
              <strong>Warning:</strong> Sample size (n={result.sampleSize}) is too small for reliable correlation.
              Results may not be meaningful with fewer than 5 countries.
            </div>
          )}

          <div className="flex items-center gap-4">
            <div>
              <p className="text-[10px] text-muted">Pearson r</p>
              <p className="text-lg font-bold font-mono text-ink">{result.pearsonR}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">R&sup2;</p>
              <p className="text-lg font-bold font-mono text-ink">{result.rSquared}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">Sample</p>
              <p className="text-sm font-semibold text-ink">n = {result.sampleSize}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">Significance</p>
              <p className="text-sm font-semibold capitalize text-ink">{result.significance}</p>
            </div>
          </div>

          {scatterOption && (
            <div>
              <ECharts option={scatterOption} style={{ height: 200, width: "100%" }} />
              <div className="flex items-center gap-2 mt-1 text-[9px] text-muted">
                <div className="w-3 h-0.5 bg-accent" />
                <span>Regression line</span>
              </div>
            </div>
          )}

          <p className="text-xs text-muted leading-relaxed">{result.interpretation}</p>

          <div className="bg-accent/10 border border-accent/30 p-2 text-[10px] text-ink">
            <strong>Important:</strong> Correlation does not establish causation. A statistical relationship
            between two variables does not mean one causes the other.
          </div>
        </div>
      )}
    </div>
  );
}
