"use client";

import { useState, useEffect, useRef } from "react";
import { getIndicatorById, indicators } from "@/data/datalab/indicators";
import { cn } from "@/lib/utils";

interface VariableSelectorProps {
  xIndicator: string;
  yIndicator: string;
  sizeType: string;
  colorType: string;
  onXChange: (id: string) => void;
  onYChange: (id: string) => void;
  onSizeChange: (type: string) => void;
  onColorChange: (type: string) => void;
}

const sizeOptions = [
  { id: "population", label: "Total Population" },
  { id: "youth_population", label: "Youth Population" },
  { id: "gdp", label: "GDP" },
  ...indicators.map((i) => ({ id: i.id, label: i.name })),
];

const colorOptions = [
  { id: "country", label: "Country" },
  { id: "subregion", label: "ASEAN Subregion" },
  { id: "income", label: "Income Category" },
  { id: "political_system", label: "Political System" },
  { id: "source_type", label: "Data Source Type" },
];

const allIndicatorOptions = indicators.map((i) => ({
  id: i.id,
  label: i.name,
  category: i.category,
}));

function SearchableSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (id: string) => void;
  options: Array<{ id: string; label: string; category?: string }>;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.id === value);

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, opt) => {
    const cat = opt.category ?? "other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(opt);
    return acc;
  }, {});

  const categoryLabels: Record<string, string> = {
    youth: "Youth",
    legal: "Legal",
    political: "Political",
    economic: "Economic",
    digital: "Digital",
    business: "Business",
    other: "Other",
  };

  return (
    <div ref={ref} className="relative">
      <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">{label}</label>
      <button
        onClick={() => setOpen(!open)}
        className="mt-1 w-full border border-border bg-bg px-2 py-1.5 text-xs text-left text-ink flex items-center justify-between"
      >
        <span className="truncate">{selected?.label ?? "Select..."}</span>
        <svg className={cn("w-3 h-3 text-muted transition-transform", open && "rotate-180")} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-bg border border-border shadow-lg max-h-48 overflow-y-auto">
          <div className="p-1 border-b border-border">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder ?? "Search..."}
              className="w-full px-2 py-1 text-xs bg-surface border border-border focus:outline-none"
              autoFocus
            />
          </div>
          {Object.entries(grouped).map(([cat, opts]) => (
            <div key={cat}>
              <div className="px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-muted bg-surface/50">
                {categoryLabels[cat] ?? cat}
              </div>
              {opts.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => { onChange(opt.id); setOpen(false); setQuery(""); }}
                  className={cn(
                    "w-full text-left px-2 py-1 text-xs hover:bg-surface transition-colors",
                    opt.id === value ? "bg-ink text-bg" : "text-ink"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-2 py-2 text-xs text-muted">No results</div>
          )}
        </div>
      )}
    </div>
  );
}

export function VariableSelector({
  xIndicator,
  yIndicator,
  sizeType,
  colorType,
  onXChange,
  onYChange,
  onSizeChange,
  onColorChange,
}: VariableSelectorProps) {
  return (
    <div className="space-y-3">
      <SearchableSelect
        label="X Axis"
        value={xIndicator}
        onChange={onXChange}
        options={allIndicatorOptions}
        placeholder="Search X axis..."
      />
      <SearchableSelect
        label="Y Axis"
        value={yIndicator}
        onChange={onYChange}
        options={allIndicatorOptions}
        placeholder="Search Y axis..."
      />

      <div>
        <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Bubble Size</label>
        <select
          value={sizeType}
          onChange={(e) => onSizeChange(e.target.value)}
          className="mt-1 w-full border border-border bg-bg px-2 py-1.5 text-xs text-ink focus:border-ink focus:outline-none"
        >
          {sizeOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Color By</label>
        <select
          value={colorType}
          onChange={(e) => onColorChange(e.target.value)}
          className="mt-1 w-full border border-border bg-bg px-2 py-1.5 text-xs text-ink focus:border-ink focus:outline-none"
        >
          {colorOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
