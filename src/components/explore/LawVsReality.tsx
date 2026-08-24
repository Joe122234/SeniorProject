"use client";

import { cn } from "@/lib/utils";

interface GapItem {
  dimension: string;
  lawScore: number;
  youthScore: number;
  gap: string;
}

const gaps: GapItem[] = [
  { dimension: "Awareness", lawScore: 80, youthScore: 35, gap: "Legal frameworks exist but youth awareness is low" },
  { dimension: "Access", lawScore: 70, youthScore: 45, gap: "Legal access mechanisms are available but underutilized" },
  { dimension: "Confidence", lawScore: 65, youthScore: 30, gap: "Youth lack confidence in navigating legal systems" },
  { dimension: "Participation", lawScore: 75, youthScore: 40, gap: "Formal participation channels exist but engagement is low" },
  { dimension: "Enforcement", lawScore: 60, youthScore: 25, gap: "Weak enforcement undermines legal protections" },
];

interface LawVsRealityProps {
  countryCode: string;
  countryName: string;
}

export default function LawVsReality({ countryCode, countryName }: LawVsRealityProps) {
  return (
    <section className="border-t border-border py-10">
      <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
        Law vs Reality
      </h2>
      <p className="mt-2 text-sm text-muted">
        Where do legal frameworks and young people&apos;s lived experiences diverge?
      </p>

      {/* Two columns */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="border border-border p-5">
          <h3 className="text-sm font-semibold text-ink">
            What the Framework Says
          </h3>
          <p className="mt-1 text-xs text-muted">
            Legal protections and institutional mechanisms that exist on paper.
          </p>
          <div className="mt-4 space-y-3">
            {gaps.map((g) => (
              <div key={g.dimension}>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink">{g.dimension}</span>
                  <span className="text-xs font-bold text-ink">{g.lawScore}%</span>
                </div>
                <div className="mt-1 h-2 w-full bg-surface">
                  <div className="h-full bg-ink" style={{ width: `${g.lawScore}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-border p-5">
          <h3 className="text-sm font-semibold text-ink">
            What Young People Report
          </h3>
          <p className="mt-1 text-xs text-muted">
            Survey and interview evidence from youth across the country.
          </p>
          <div className="mt-4 space-y-3">
            {gaps.map((g) => (
              <div key={g.dimension}>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink">{g.dimension}</span>
                  <span className="text-xs font-bold text-accent">{g.youthScore}%</span>
                </div>
                <div className="mt-1 h-2 w-full bg-surface">
                  <div className="h-full bg-accent" style={{ width: `${g.youthScore}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gap analysis */}
      <div className="mt-6 border border-border p-5">
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
          Where does the gap appear?
        </h3>
        <div className="mt-4 space-y-3">
          {gaps.map((g) => (
            <div key={g.dimension} className="flex items-start gap-3">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center bg-accent text-[10px] font-bold text-ink">
                {g.lawScore - g.youthScore}
              </div>
              <div>
                <p className="text-xs font-semibold text-ink">{g.dimension}</p>
                <p className="mt-0.5 text-xs text-muted">{g.gap}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[10px] text-muted">
        DEMO DATA — Gap scores are illustrative. Actual gaps require empirical research
        combining legal analysis with youth survey data.
      </p>
    </section>
  );
}
