"use client";

import { useState, useEffect, useRef } from "react";
import { getAvailableYears } from "@/lib/datalab-utils";
import { cn } from "@/lib/utils";

interface TimeControllerProps {
  year: number;
  onYearChange: (year: number) => void;
}

const speeds = [
  { label: "Slow", ms: 2000 },
  { label: "Normal", ms: 1000 },
  { label: "Fast", ms: 400 },
];

export function TimeController({ year, onYearChange }: TimeControllerProps) {
  const years = getAvailableYears();
  const minYear = years[0];
  const maxYear = years[years.length - 1];
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const yearRef = useRef(year);
  yearRef.current = year;

  useEffect(() => {
    if (!playing) return;

    const id = setInterval(() => {
      const nextYear = yearRef.current + 1;
      if (nextYear > maxYear) {
        setPlaying(false);
        return;
      }
      onYearChange(nextYear);
    }, speeds[speedIdx].ms);

    return () => clearInterval(id);
  }, [playing, speedIdx, maxYear, onYearChange]);

  const stepBack = () => {
    const idx = years.indexOf(year);
    if (idx > 0) onYearChange(years[idx - 1]);
  };

  const stepForward = () => {
    const idx = years.indexOf(year);
    if (idx < years.length - 1) onYearChange(years[idx + 1]);
  };

  const reset = () => {
    setPlaying(false);
    onYearChange(minYear);
  };

  const progress = ((year - minYear) / (maxYear - minYear)) * 100;

  return (
    <div className="border border-border bg-bg p-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button onClick={reset} className="p-1 text-muted hover:text-ink transition-colors" title="Reset">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="6" height="16" />
              <rect x="14" y="4" width="6" height="16" />
            </svg>
          </button>
          <button onClick={stepBack} disabled={year <= minYear} className="p-1 text-muted hover:text-ink transition-colors disabled:opacity-30" title="Step back">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button onClick={() => setPlaying(!playing)} className="p-1.5 bg-ink text-bg hover:bg-ink/90 transition-colors" title={playing ? "Pause" : "Play"}>
            {playing ? (
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>
          <button onClick={stepForward} disabled={year >= maxYear} className="p-1 text-muted hover:text-ink transition-colors disabled:opacity-30" title="Step forward">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="flex-1 relative">
          <div className="h-1 bg-surface w-full">
            <div className="h-full bg-accent transition-all" style={{ width: `${progress}%` }} />
          </div>
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={year}
            onChange={(e) => onYearChange(parseInt(e.target.value))}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
          <div className="flex justify-between mt-1">
            {years.map((y) => (
              <button
                key={y}
                onClick={() => onYearChange(y)}
                className={cn(
                  "text-[9px] transition-colors",
                  y === year ? "text-ink font-bold" : "text-muted hover:text-ink"
                )}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div className="text-lg font-bold text-ink font-mono w-12 text-right">{year}</div>

        <button
          onClick={() => setSpeedIdx((prev) => (prev + 1) % speeds.length)}
          className="text-[9px] text-muted border border-border px-1.5 py-0.5 hover:border-ink transition-colors"
          title={`Speed: ${speeds[speedIdx].label}`}
        >
          {speeds[speedIdx].label}
        </button>
      </div>
    </div>
  );
}
