"use client";

import { useState } from "react";
import { Send, AlertTriangle } from "lucide-react";

interface ArgumentMap {
  claim: string;
  supporting: string[];
  opposing: string[];
  legalConsiderations: string[];
  politicalConsiderations: string[];
  businessConsiderations: string[];
  evidenceGaps: string[];
}

export default function ArgumentMapper() {
  const [claim, setClaim] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ArgumentMap | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!claim.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/argument-map", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claim }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        claim,
        supporting: ["Unable to analyze — API connection error"],
        opposing: [],
        legalConsiderations: [],
        politicalConsiderations: [],
        businessConsiderations: [],
        evidenceGaps: [],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Argument Mapper
      </h1>
      <p className="mt-2 text-sm text-muted">
        Enter a claim. AI organizes the evidence for and against it, plus
        legal, political, and business considerations.
      </p>
      <p className="mt-1 text-xs text-muted">
        Useful for MUN preparation, policy papers, and research arguments.
      </p>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={claim}
            onChange={(e) => setClaim(e.target.value)}
            placeholder="e.g., ASEAN should create a regional youth employment standard"
            className="flex-1 border border-border bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !claim.trim()}
            className="bg-ink px-5 py-2.5 text-sm font-semibold text-bg transition-colors hover:bg-ink/90 disabled:opacity-50"
          >
            {loading ? "Mapping..." : "Map Argument"}
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-10">
          {/* Central claim */}
          <div className="border-2 border-ink p-5 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Claim</p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-ink">
              {result.claim}
            </p>
          </div>

          {/* Branches */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="border border-green-500 p-5">
              <h3 className="text-sm font-semibold text-green-700">Supporting Evidence</h3>
              <ul className="mt-2 space-y-1">
                {result.supporting.map((s, i) => (
                  <li key={i} className="text-xs text-muted">+ {s}</li>
                ))}
              </ul>
            </div>
            <div className="border border-red-500 p-5">
              <h3 className="text-sm font-semibold text-red-700">Opposing Evidence</h3>
              <ul className="mt-2 space-y-1">
                {result.opposing.map((o, i) => (
                  <li key={i} className="text-xs text-muted">− {o}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Legal Considerations</h3>
              <ul className="mt-2 space-y-1">
                {result.legalConsiderations.map((l, i) => (
                  <li key={i} className="text-xs text-muted">⚖ {l}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Political Considerations</h3>
              <ul className="mt-2 space-y-1">
                {result.politicalConsiderations.map((p, i) => (
                  <li key={i} className="text-xs text-muted">🏛 {p}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5 sm:col-span-2">
              <h3 className="text-sm font-semibold text-ink">Business Considerations</h3>
              <ul className="mt-2 space-y-1">
                {result.businessConsiderations.map((b, i) => (
                  <li key={i} className="text-xs text-muted">💼 {b}</li>
                ))}
              </ul>
            </div>
          </div>

          {result.evidenceGaps.length > 0 && (
            <div className="mt-6 border border-accent/30 bg-accent/5 p-5">
              <h3 className="text-sm font-semibold text-ink">Evidence Gaps</h3>
              <ul className="mt-2 space-y-1">
                {result.evidenceGaps.map((g, i) => (
                  <li key={i} className="text-xs text-muted">⚠ {g}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
