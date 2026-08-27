"use client";

import { useState } from "react";
import { getBubbleData } from "@/lib/datalab-utils";
import { getIndicatorById, indicators } from "@/data/datalab/indicators";
import { observations } from "@/data/datalab/observations";
import { datalabCountries } from "@/data/datalab/countries";

interface ExportControlsProps {
  xIndicator: string;
  yIndicator: string;
  sizeType: string;
  year: number;
  urlState: string;
}

export function ExportControls({
  xIndicator,
  yIndicator,
  sizeType,
  year,
  urlState,
}: ExportControlsProps) {
  const [copied, setCopied] = useState(false);

  const downloadCsv = () => {
    const data = getBubbleData(xIndicator, yIndicator, sizeType, year);
    const xMeta = getIndicatorById(xIndicator);
    const yMeta = getIndicatorById(yIndicator);

    const header = `Country,${xMeta?.name},${yMeta?.name},Size\n`;
    const rows = data
      .map((d) => `${d.name},${d.x},${d.y},${d.size}`)
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `asean-datalab-${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadFullDataset = () => {
    const header = "Country,ISO Code,Indicator,Category,Year,Value,Source\n";
    const rows = observations
      .map((o) => {
        const country = datalabCountries.find((c) => c.id === o.countryId);
        const ind = indicators.find((i) => i.id === o.indicatorId);
        const source = o.sourceId === "demo_asean_youth_survey" ? "Original Research" : "External Data";
        return `${country?.name ?? o.countryId},${country?.isoCode ?? ""},${ind?.name ?? o.indicatorId},${ind?.category ?? ""},${o.year},${o.value},${source}`;
      })
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `asean-youth-full-dataset.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPng = () => {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `asean-datalab-${year}.png`;
    a.click();
  };

  const copyLink = async () => {
    const fullUrl = `${window.location.origin}/data/lab?${urlState}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = fullUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex gap-2 items-center flex-wrap">
      <button
        onClick={downloadCsv}
        className="border border-border px-2 py-1 text-[10px] text-ink hover:border-ink transition-colors"
      >
        Download CSV
      </button>
      <button
        onClick={downloadFullDataset}
        className="border border-border px-2 py-1 text-[10px] text-ink hover:border-ink transition-colors"
      >
        Full Dataset
      </button>
      <button
        onClick={downloadPng}
        className="border border-border px-2 py-1 text-[10px] text-ink hover:border-ink transition-colors"
      >
        Download PNG
      </button>
      <div className="relative">
        <button
          onClick={copyLink}
          className="border border-border px-2 py-1 text-[10px] text-ink hover:border-ink transition-colors"
        >
          Copy Link
        </button>
        {copied && (
          <span className="absolute -top-6 right-0 bg-ink text-bg px-2 py-0.5 text-[9px] whitespace-nowrap">
            Copied!
          </span>
        )}
      </div>
    </div>
  );
}
