import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getLawById } from "@/data/laws";

interface Props {
  params: Promise<{ lawId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lawId } = await params;
  const law = getLawById(lawId);
  if (!law) return { title: "Not Found" };
  return {
    title: law.name,
    description: law.summary,
  };
}

export default async function LawDetailPage({ params }: Props) {
  const { lawId } = await params;
  const law = getLawById(lawId);
  if (!law) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted">
        <Link href="/explore/law" className="hover:text-ink transition-colors">
          Law Explorer
        </Link>
        <span>/</span>
        <span className="text-ink font-medium">{law.name}</span>
      </div>

      {/* Header */}
      <div className="mt-6 border-b border-border pb-6">
        <div className="flex items-center gap-2">
          <span className="bg-accent/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
            {law.category}
          </span>
          <span className="bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted">
            {law.status}
          </span>
        </div>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-ink sm:text-3xl">
          {law.name}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {law.country} · Effective: {law.effectiveDate} · Last verified:{" "}
          {law.lastVerified}
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8 py-8">
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            What is it?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {law.description}
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            Who does it affect?
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {law.whoIsAffected.map((w) => (
              <span
                key={w}
                className="border border-border px-2 py-1 text-xs text-ink"
              >
                {w}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            What problem does it address?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {law.problemAddressed}
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            Key Provisions
          </h2>
          <ul className="mt-2 space-y-2">
            {law.keyProvisions.map((p) => (
              <li key={p} className="flex gap-2 text-sm text-muted">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-6 sm:grid-cols-2">
          <section className="border border-border p-5">
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
              Youth Implications
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {law.youthImplications}
            </p>
          </section>
          <section className="border border-border p-5">
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
              Business Implications
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {law.businessImplications}
            </p>
          </section>
        </div>

        {law.relatedLaws.length > 0 && (
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
              Related Laws
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {law.relatedLaws.map((r) => (
                <span
                  key={r}
                  className="border border-border px-2 py-1 text-xs text-muted"
                >
                  {r}
                </span>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            Sources
          </h2>
          <div className="mt-2 space-y-1">
            {law.sources.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-xs text-muted">
                <span className="h-1 w-1 bg-accent" />
                <span>{s.name}</span>
                <span className="text-[10px] text-muted">({s.type})</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-border pt-6">
        <p className="text-xs text-muted">
          <span className="font-semibold text-accent">EDUCATIONAL RESEARCH TOOL</span> —
          This information is for educational purposes only and does not
          constitute legal advice. Always consult qualified legal professionals.
        </p>
      </div>
    </div>
  );
}
