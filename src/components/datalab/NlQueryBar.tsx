"use client";

import { useState, useCallback } from "react";

interface NlQueryBarProps {
  xIndicator: string;
  yIndicator: string;
  year: number;
  onHighlight: (countryIds: string[]) => void;
}

const EXAMPLE_QUERIES = [
  "Which countries are improving fastest?",
  "Show outliers in legal literacy",
  "Compare mainland vs maritime countries",
  "What drives Vietnam's position?",
];

export function NlQueryBar({ xIndicator, yIndicator, year, onHighlight }: NlQueryBarProps) {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = useCallback(async (q?: string) => {
    const text = q ?? query;
    if (!text.trim()) return;
    setLoading(true);
    setAnswer(null);
    try {
      const res = await fetch("/api/datalab-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          xIndicator,
          yIndicator,
          year,
          selectedCountries: [],
          pinnedCountries: [],
          mode: "query",
          query: text.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setAnswer(data.insights ?? "No answer generated.");
      if (data.highlightCountries?.length > 0) {
        onHighlight(data.highlightCountries);
      }
    } catch {
      setAnswer("Unable to process query. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [query, xIndicator, yIndicator, year, onHighlight]);

  return (
    <div className="mb-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <svg className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Ask about the data..."
            className="w-full border border-border bg-bg pl-7 pr-2 py-1.5 text-[10px] text-ink placeholder:text-muted/50 focus:border-ink focus:outline-none"
          />
        </div>
        <button
          onClick={() => handleSubmit()}
          disabled={loading || !query.trim()}
          className="border border-border px-3 py-1.5 text-[10px] text-ink hover:border-ink transition-colors disabled:opacity-30"
        >
          {loading ? "..." : "Ask"}
        </button>
      </div>

      {!answer && !loading && (
        <div className="flex flex-wrap gap-1 mt-2">
          {EXAMPLE_QUERIES.map((q) => (
            <button
              key={q}
              onClick={() => { setQuery(q); handleSubmit(q); }}
              className="border border-border px-2 py-0.5 text-[9px] text-muted hover:border-ink hover:text-ink transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {answer && (
        <div className="mt-2 border border-accent/30 bg-accent/5 p-2 text-[10px] text-ink leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}
