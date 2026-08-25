"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { enforcementData, EnforcementData } from "@/data/enforcement-data";

const ECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

interface LegalHeatmapProps {
  countryCode: string;
  countryName: string;
}

const categoryLabels = ["Privacy", "Employment", "Corporate", "IP", "Digital"];

function buildHeatmapData(data: EnforcementData[]) {
  const result: [number, number, number][] = [];

  data.forEach((entry, rowIdx) => {
    const penaltySeverity = entry.penalties.reduce((max, p) => {
      if (p.type === "criminal") return Math.max(max, 4);
      if (p.type === "administrative" && p.amount?.includes("10%")) return Math.max(max, 5);
      if (p.type === "administrative" && p.amount?.includes("million")) return Math.max(max, 3);
      return Math.max(max, 2);
    }, 1);
    result.push([0, rowIdx, penaltySeverity]);
    result.push([1, rowIdx, entry.recentActions.length >= 3 ? 4 : entry.recentActions.length]);
    result.push([2, rowIdx, entry.enforcementMechanism.includes("criminal") ? 4 : 3]);
  });

  return result;
}

export function LegalHeatmap({ countryCode, countryName }: LegalHeatmapProps) {
  const countryData = enforcementData.filter((e) => e.countryCode === countryCode);

  const option = useMemo(() => {
    const indicators = ["Penalty Severity", "Recent Activity", "Enforcement Power"];
    const yAxisData = countryData.map((e) => e.lawName.length > 30 ? e.lawName.slice(0, 28) + "..." : e.lawName);
    const heatmapData = buildHeatmapData(countryData);

    return {
      tooltip: {
        position: "top",
        formatter: (params: { value: [number, number, number]; data: [number, number, number] }) => {
          const law = countryData[params.data[1]];
          const dimension = indicators[params.data[0]];
          return `<b>${law?.lawName || ""}</b><br/>${dimension}: ${params.data[2]}/5`;
        },
      },
      xAxis: {
        type: "category",
        data: indicators,
        splitArea: { show: true },
        axisLabel: { fontSize: 11 },
      },
      yAxis: {
        type: "category",
        data: yAxisData,
        splitArea: { show: true },
        axisLabel: { fontSize: 10, width: 120, overflow: "truncate" },
      },
      visualMap: {
        min: 1,
        max: 5,
        calculable: true,
        orient: "horizontal",
        left: "center",
        bottom: "0%",
        inRange: {
          color: ["#f7fbff", "#6baed6", "#08306b"],
        },
      },
      series: [
        {
          type: "heatmap",
          data: heatmapData,
          label: { show: true, fontSize: 12, color: "#fff" },
          emphasis: {
            itemStyle: { shadowBlur: 10, shadowColor: "rgba(0, 0, 0, 0.5)" },
          },
        },
      ],
    };
  }, [countryData]);

  if (countryData.length === 0) {
    return (
      <div className="text-center py-8 text-[#000022]/50">
        No enforcement data available for {countryName}.
      </div>
    );
  }

  return (
    <Card className="border border-[#000022]/10">
      <CardHeader>
        <CardTitle className="font-[family-name:var(--font-source-serif)] text-lg text-[#000022]">
          Enforcement Intensity Heatmap — {countryName}
        </CardTitle>
        <p className="text-sm text-[#000022]/60">
          Penalty severity, recent enforcement activity, and enforcement power by law
        </p>
      </CardHeader>
      <CardContent>
        <ECharts option={option} style={{ height: 280, width: "100%" }} />
        <div className="mt-4 space-y-2">
          {countryData.map((entry) => (
            <div key={entry.lawId} className="border border-[#000022]/5 rounded p-3">
              <div className="font-medium text-sm">{entry.lawName}</div>
              <div className="text-xs text-[#000022]/50 mb-1">{entry.enforcementBody}</div>
              <div className="flex flex-wrap gap-1">
                {entry.penalties.map((p, i) => (
                  <span key={i} className="text-xs bg-[#000022]/5 px-2 py-0.5 rounded">
                    {p.type}: {p.amount || p.imprisonment}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
