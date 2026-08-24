import type { Metadata } from "next";
import { researchFindings } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research methodology and findings for the ASEAN Youth, Law & Regional Futures platform.",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Research
      </h1>

      <section className="mt-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
          Methodology
        </h2>
        <div className="mt-4 space-y-4 text-sm text-muted">
          <p>
            This platform is designed to support multi-method research combining
            quantitative surveys, qualitative interviews, legal analysis, and
            policy review. The research framework connects three disciplines:
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="border border-border p-4">
              <h3 className="text-sm font-semibold text-ink">Law</h3>
              <p className="mt-1 text-xs text-muted">
                Comparative legal analysis of frameworks affecting young people
                across ASEAN.
              </p>
            </div>
            <div className="border border-border p-4">
              <h3 className="text-sm font-semibold text-ink">Political Science</h3>
              <p className="mt-1 text-xs text-muted">
                Institutional analysis of ASEAN governance, policy processes, and
                youth participation mechanisms.
              </p>
            </div>
            <div className="border border-border p-4">
              <h3 className="text-sm font-semibold text-ink">Technology</h3>
              <p className="mt-1 text-xs text-muted">
                Data architecture, visualization, and interactive systems for
                making research accessible.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
          Findings
        </h2>
        <p className="mt-2 text-sm text-muted">
          All findings below are marked as demonstration data for development
          purposes.
        </p>
        <div className="mt-4 space-y-4">
          {researchFindings.map((r) => (
            <div key={r.id} className="border border-border p-5">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-ink">{r.title}</h3>
                <span className="bg-accent/20 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
                  DEMO
                </span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-semibold ${
                    r.confidence === "high"
                      ? "bg-green-100 text-green-800"
                      : r.confidence === "medium"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {r.confidence} confidence
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{r.finding}</p>
              <p className="mt-2 text-xs text-muted">{r.evidence}</p>
              <p className="mt-1 text-[10px] text-muted">{r.source}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
