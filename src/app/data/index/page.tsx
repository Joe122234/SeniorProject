import type { Metadata } from "next";
import { countries } from "@/data/countries";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ASEAN Youth Index",
  description:
    "Pre-built index measuring youth participation, opportunity, and rights across ASEAN.",
};

const dimensions = [
  { key: "political", label: "Political Participation", get: (c: typeof countries[0]) => c.politics.youthParticipation },
  { key: "economic", label: "Economic Opportunity", get: (c: typeof countries[0]) => c.youth.economicOpportunity },
  { key: "digital", label: "Digital Participation", get: (c: typeof countries[0]) => c.youth.digitalParticipation },
  { key: "business", label: "Business Environment", get: (c: typeof countries[0]) => c.business.easeOfDoingBusiness },
];

export default function YouthIndexPage() {
  const rankings = countries.map((c) => {
    const scores = dimensions.map((d) => d.get(c));
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    return { country: c, score: avg, scores };
  }).sort((a, b) => b.score - a.score);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        ASEAN Youth Index
      </h1>
      <p className="mt-2 text-sm text-muted">
        Composite index measuring youth conditions across 4 dimensions.
      </p>
      <p className="mt-1 text-xs text-accent">
        All scores are demonstration data. Methodology is transparent — see below.
      </p>

      <div className="mt-6 border border-border p-4">
        <Link href="/data/index/build" className="text-xs font-semibold text-accent hover:text-ink transition-colors">
          Want to change the weights? Build Your Own Index →
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto border border-border">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface">
              <th className="px-4 py-3 text-xs font-semibold text-ink">#</th>
              <th className="px-4 py-3 text-xs font-semibold text-ink">Country</th>
              <th className="px-4 py-3 text-xs font-semibold text-ink">Score</th>
              {dimensions.map((d) => (
                <th key={d.key} className="px-4 py-3 text-xs font-semibold text-ink">{d.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rankings.map((entry, i) => (
              <tr key={entry.country.id} className="border-b border-border">
                <td className="px-4 py-3 text-xs font-bold text-ink">{i + 1}</td>
                <td className="px-4 py-3 text-sm font-semibold text-ink">
                  {entry.country.flag} {entry.country.name}
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-bold text-ink">{entry.score}</span>
                </td>
                {entry.scores.map((s, j) => (
                  <td key={j} className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 bg-surface">
                        <div className="h-full bg-accent" style={{ width: `${s}%` }} />
                      </div>
                      <span className="text-xs text-muted">{s}</span>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 border border-border p-5">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
          Methodology
        </h2>
        <div className="mt-3 space-y-2 text-xs text-muted">
          <p><strong>Political Participation:</strong> Youth engagement in formal political processes (0-100)</p>
          <p><strong>Economic Opportunity:</strong> Access to employment, entrepreneurship, and economic mobility (0-100)</p>
          <p><strong>Digital Participation:</strong> Access to and use of digital technology (0-100)</p>
          <p><strong>Business Environment:</strong> Ease of starting and operating a business (0-100)</p>
          <p className="mt-3 text-accent">
            Each dimension has limitations. Scores are based on demonstration data and should not be used as actual rankings.
          </p>
        </div>
      </div>
    </div>
  );
}
