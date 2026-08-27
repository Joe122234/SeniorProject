"use client";

import { useMemo, useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { getBubbleData, getTrailData, getCountryColor } from "@/lib/datalab-utils";
import { getIndicatorById } from "@/data/datalab/indicators";
import { datalabCountries } from "@/data/datalab/countries";
import { observations } from "@/data/datalab/observations";

const ECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

interface BubbleChartProps {
  xIndicator: string;
  yIndicator: string;
  sizeType: string;
  colorType: string;
  year: number;
  selectedCountries: string[];
  pinnedCountries: string[];
  showTrails: boolean;
  countryFilter?: string[];
  sourceTypes?: string[];
  onCountrySelect: (countryId: string) => void;
  onCountryPin: (countryId: string) => void;
}

function getCountryColorByType(countryId: string, colorType: string): string {
  const country = datalabCountries.find((c) => c.id === countryId);
  if (!country) return "#9CA3AF";

  switch (colorType) {
    case "subregion":
      return country.subregion === "mainland" ? "#000022" : "#EABA6B";
    case "income":
      switch (country.income) {
        case "high": return "#000022";
        case "upper_middle": return "#EABA6B";
        case "lower_middle": return "#6B7280";
        case "low": return "#D1D5DB";
        default: return "#9CA3AF";
      }
    case "political_system":
      switch (country.politicalSystem) {
        case "democracy": return "#000022";
        case "hybrid": return "#EABA6B";
        case "authoritarian": return "#6B7280";
        default: return "#9CA3AF";
      }
    default:
      return getCountryColor(countryId);
  }
}

function getColorLegend(colorType: string) {
  switch (colorType) {
    case "subregion":
      return [
        { color: "#000022", label: "Mainland" },
        { color: "#EABA6B", label: "Maritime" },
      ];
    case "income":
      return [
        { color: "#000022", label: "High Income" },
        { color: "#EABA6B", label: "Upper Middle" },
        { color: "#6B7280", label: "Lower Middle" },
        { color: "#D1D5DB", label: "Low Income" },
      ];
    case "political_system":
      return [
        { color: "#000022", label: "Democracy" },
        { color: "#EABA6B", label: "Hybrid" },
        { color: "#6B7280", label: "Authoritarian" },
      ];
    default:
      return null;
  }
}

export function BubbleChart({
  xIndicator,
  yIndicator,
  sizeType,
  colorType,
  year,
  selectedCountries,
  pinnedCountries,
  showTrails,
  countryFilter,
  sourceTypes,
  onCountrySelect,
  onCountryPin,
}: BubbleChartProps) {
  const xMeta = getIndicatorById(xIndicator);
  const yMeta = getIndicatorById(yIndicator);

  const [shiftHeld, setShiftHeld] = useState(false);
  useEffect(() => {
    const down = (e: KeyboardEvent) => e.key === "Shift" && setShiftHeld(true);
    const up = (e: KeyboardEvent) => e.key === "Shift" && setShiftHeld(false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  const bubbleData = useMemo(
    () => getBubbleData(xIndicator, yIndicator, sizeType, year, countryFilter, sourceTypes),
    [xIndicator, yIndicator, sizeType, year, countryFilter, sourceTypes]
  );

  const legend = useMemo(() => getColorLegend(colorType), [colorType]);

  const trailSeries = useMemo(() => {
    if (!showTrails || pinnedCountries.length === 0) return [];
    const years = [...new Set(observations.map((o) => o.year))].sort();

    return pinnedCountries.map((countryId) => {
      const trail = getTrailData(countryId, xIndicator, yIndicator, years);
      const color = getCountryColorByType(countryId, colorType);
      return {
        type: "line" as const,
        data: trail.map((t) => [t.x, t.y]),
        lineStyle: { color, width: 1.5, opacity: 0.4, type: "dashed" as const },
        symbol: "circle",
        symbolSize: 6,
        itemStyle: { color, opacity: 0.6 },
        z: 1,
      };
    });
  }, [showTrails, pinnedCountries, xIndicator, yIndicator, colorType]);

  const option = useMemo(() => {
    const maxSize = Math.max(...bubbleData.map((d) => d.size), 1);

    const seriesData = bubbleData.map((d) => ({
      name: d.name,
      value: [d.x, d.y, d.size, d.countryId, d.name, d.flag],
      symbolSize: Math.max((d.size / maxSize) * 50, 12),
      itemStyle: {
        color: getCountryColorByType(d.countryId, colorType),
        opacity: pinnedCountries.length > 0
          ? pinnedCountries.includes(d.countryId) ? 1 : 0.25
          : selectedCountries.includes(d.countryId) ? 1 : 0.75,
        borderColor: selectedCountries.includes(d.countryId) || pinnedCountries.includes(d.countryId)
          ? "#EABA6B" : "transparent",
        borderWidth: selectedCountries.includes(d.countryId) || pinnedCountries.includes(d.countryId)
          ? 2 : 0,
      },
      label: {
        show: true,
        formatter: "{@[4]}",
        position: "top",
        distance: 5,
        fontSize: 10,
        fontFamily: "IBM Plex Sans",
        color: "#000022",
        opacity: pinnedCountries.length > 0
          ? pinnedCountries.includes(d.countryId) ? 1 : 0.3
          : 0.8,
      },
    }));

    return {
      animation: true,
      animationDuration: 600,
      animationEasing: "cubicOut",
      grid: {
        left: 60,
        right: 30,
        top: 30,
        bottom: 60,
        containLabel: false,
      },
      xAxis: {
        type: "value",
        name: xMeta?.name ?? xIndicator,
        nameLocation: "center",
        nameGap: 35,
        nameTextStyle: {
          fontFamily: "IBM Plex Sans",
          fontSize: 11,
          fontWeight: "bold",
          color: "#000022",
        },
        axisLabel: {
          fontFamily: "IBM Plex Sans",
          fontSize: 10,
          color: "#6B7280",
        },
        splitLine: { lineStyle: { color: "#F0F0F0" } },
        axisLine: { lineStyle: { color: "#D1D5DB" } },
      },
      yAxis: {
        type: "value",
        name: yMeta?.name ?? yIndicator,
        nameLocation: "center",
        nameGap: 45,
        nameTextStyle: {
          fontFamily: "IBM Plex Sans",
          fontSize: 11,
          fontWeight: "bold",
          color: "#000022",
        },
        axisLabel: {
          fontFamily: "IBM Plex Sans",
          fontSize: 10,
          color: "#6B7280",
        },
        splitLine: { lineStyle: { color: "#F0F0F0" } },
        axisLine: { lineStyle: { color: "#D1D5DB" } },
      },
      tooltip: {
        trigger: "item",
        backgroundColor: "#FBFBFB",
        borderColor: "#D1D5DB",
        borderWidth: 1,
        textStyle: { fontFamily: "IBM Plex Sans", fontSize: 11, color: "#000022" },
        formatter: (params: { value: number[] }) => {
          const [x, y, size, countryId, name, flag] = params.value;
          return `<div style="font-weight:600;margin-bottom:4px">${flag} ${name}</div>
            <div style="font-size:10px;color:#6B7280">${xMeta?.name}: <b>${x}</b> ${xMeta?.unit}</div>
            <div style="font-size:10px;color:#6B7280">${yMeta?.name}: <b>${y}</b> ${yMeta?.unit}</div>
            <div style="font-size:9px;color:#9CA3AF;margin-top:4px">Click to select · Shift+click to pin</div>`;
        },
      },
      dataZoom: [
        {
          type: "inside",
          xAxisIndex: 0,
          filterMode: "none",
        },
        {
          type: "inside",
          yAxisIndex: 0,
          filterMode: "none",
        },
      ],
      series: [
        ...trailSeries,
        {
          type: "scatter",
          data: seriesData,
          emphasis: {
            itemStyle: {
              borderColor: "#EABA6B",
              borderWidth: 3,
              shadowBlur: 8,
              shadowColor: "rgba(0,0,0,0.15)",
            },
            label: { fontSize: 12, fontWeight: "bold" },
          },
          markLine: {
            silent: true,
            lineStyle: { color: "#D1D5DB", type: "dashed", width: 1 },
            label: { show: false },
            data: [
              { type: "average" as const, xAxis: true },
              { type: "average" as const, yAxis: true },
            ],
          },
        },
      ],
    };
  }, [
    bubbleData, xMeta, yMeta, xIndicator, yIndicator,
    colorType, selectedCountries, pinnedCountries, trailSeries,
  ]);

  const handleClick = useCallback(
    (params: { value?: (string | number)[] }) => {
      if (params.value?.[3]) {
        const countryId = String(params.value[3]);
        if (shiftHeld) {
          onCountryPin(countryId);
        } else {
          onCountrySelect(countryId);
        }
      }
    },
    [shiftHeld, onCountrySelect, onCountryPin]
  );

  return (
    <div className="relative w-full" style={{ height: "100%", minHeight: 400 }}>
      <ECharts
        option={option}
        style={{ height: "100%", width: "100%" }}
        onEvents={{ click: handleClick }}
        opts={{ renderer: "canvas" }}
      />
      {legend && (
        <div className="absolute top-2 right-2 bg-bg/90 border border-border p-2 text-[9px] space-y-1">
          {legend.map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-muted">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
