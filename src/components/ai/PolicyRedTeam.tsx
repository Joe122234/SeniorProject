"use client";

import { useState } from "react";
import { AlertTriangle, Send, Shield, Target, Scale, Building2, Users, AlertCircle } from "lucide-react";

interface RedTeamResult {
  legalRisks: string[];
  politicalObstacles: string[];
  businessConcerns: string[];
  implementationProblems: string[];
  unintendedEffects: string[];
  evidenceGaps: string[];
  overallAssessment: string;
}

export default function PolicyRedTeam() {
  const [proposal, setProposal] = useState("");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RedTeamResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposal.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/red-team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal, context }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        legalRisks: ["Unable to analyze — API connection error"],
        politicalObstacles: [],
        businessConcerns: [],
        implementationProblems: [],
        unintendedEffects: [],
        evidenceGaps: [],
        overallAssessment: "Analysis unavailable. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Policy Red Team
      </h1>
      <p className="mt-2 text-sm text-muted">
        Stress-test your policy proposal. AI identifies risks, obstacles, and
        gaps you might have missed.
      </p>

      <div className="mt-4 flex items-start gap-2 border border-accent/30 bg-accent/5 p-3">
        <AlertTriangle size={14} className="mt-0.5 flex-shrink-0 text-accent" />
        <p className="text-xs text-muted">
          This tool uses AI to critique policy proposals. It identifies potential
          issues but should not be the sole basis for policy decisions.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-xs font-semibold text-ink">Your Policy Proposal</label>
          <textarea
            value={proposal}
            onChange={(e) => setProposal(e.target.value)}
            placeholder="e.g., ASEAN should create a regional youth employment certification recognized across all member states..."
            rows={4}
            className="mt-1 w-full border border-border bg-bg px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-ink">Additional Context (optional)</label>
          <textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="e.g., Target countries: Thailand, Singapore, Indonesia. Budget: $50M. Timeline: 3 years."
            rows={2}
            className="mt-1 w-full border border-border bg-bg px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !proposal.trim()}
          className="w-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-ink/90 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Red Team This Proposal →"}
        </button>
      </form>

      {result && (
        <div className="mt-10 space-y-4">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Red Team Analysis
          </h2>

          {[
            { title: "Legal Risks", items: result.legalRisks, icon: Scale, color: "text-red-600" },
            { title: "Political Obstacles", items: result.politicalObstacles, icon: Building2, color: "text-orange-600" },
            { title: "Business Concerns", items: result.businessConcerns, icon: Target, color: "text-yellow-600" },
            { title: "Implementation Problems", items: result.implementationProblems, icon: AlertCircle, color: "text-blue-600" },
            { title: "Unintended Effects", items: result.unintendedEffects, icon: Users, color: "text-purple-600" },
            { title: "Evidence Gaps", items: result.evidenceGaps, icon: Shield, color: "text-gray-600" },
          ].map((section) => (
            <div key={section.title} className="border border-border p-5">
              <div className="flex items-center gap-2">
                <section.icon size={16} className={section.color} />
                <h3 className="text-sm font-semibold text-ink">{section.title}</h3>
              </div>
              <ul className="mt-2 space-y-1">
                {section.items.map((item, i) => (
                  <li key={i} className="text-xs text-muted">• {item}</li>
                ))}
                {section.items.length === 0 && (
                  <li className="text-xs text-muted italic">No issues identified</li>
                )}
              </ul>
            </div>
          ))}

          <div className="border border-accent/30 bg-accent/5 p-5">
            <h3 className="text-sm font-semibold text-ink">Overall Assessment</h3>
            <p className="mt-2 text-sm text-muted">{result.overallAssessment}</p>
          </div>
        </div>
      )}
    </div>
  );
}
