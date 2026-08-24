import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { countries, getCountryById } from "@/data/countries";
import { getLawsByCountry } from "@/data/laws";
import { getResearchByCountry } from "@/data/research";
import LawVsReality from "@/components/explore/LawVsReality";

interface Props {
  params: Promise<{ country: string }>;
}

export async function generateStaticParams() {
  return countries.map((c) => ({ country: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country: id } = await params;
  const country = getCountryById(id);
  if (!country) return { title: "Not Found" };
  return {
    title: country.name,
    description: `Explore ${country.name}'s legal, political, and youth landscape in ASEAN.`,
  };
}

export default async function CountryProfilePage({ params }: Props) {
  const { country: id } = await params;
  const country = getCountryById(id);
  if (!country) notFound();

  const countryLaws = getLawsByCountry(country.code);
  const research = getResearchByCountry(country.name);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-border pb-8">
        <Link
          href="/explore"
          className="text-xs font-semibold uppercase tracking-wider text-accent hover:text-ink transition-colors"
        >
          ← Back to Explorer
        </Link>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold text-ink sm:text-4xl">
          {country.flag} {country.name}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {country.politics.system} · Capital: {country.capital} · Population:{" "}
          {country.population}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={`/compare?countries=${country.id}`}
            className="border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink transition-colors"
          >
            Compare with others
          </Link>
          <Link
            href="/explore/law"
            className="border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink transition-colors"
          >
            View laws
          </Link>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 gap-4 border-b border-border py-8 sm:grid-cols-4">
        <div>
          <p className="text-xs text-muted">Youth Participation</p>
          <p className="mt-1 text-2xl font-bold text-ink">
            {country.politics.youthParticipation}
          </p>
          <div className="mt-1 h-1.5 w-full bg-surface">
            <div
              className="h-full bg-accent"
              style={{ width: `${country.politics.youthParticipation}%` }}
            />
          </div>
        </div>
        <div>
          <p className="text-xs text-muted">Ease of Business</p>
          <p className="mt-1 text-2xl font-bold text-ink">
            {country.business.easeOfDoingBusiness}
          </p>
          <div className="mt-1 h-1.5 w-full bg-surface">
            <div
              className="h-full bg-accent"
              style={{ width: `${country.business.easeOfDoingBusiness}%` }}
            />
          </div>
        </div>
        <div>
          <p className="text-xs text-muted">Economic Opportunity</p>
          <p className="mt-1 text-2xl font-bold text-ink">
            {country.youth.economicOpportunity}
          </p>
          <div className="mt-1 h-1.5 w-full bg-surface">
            <div
              className="h-full bg-accent"
              style={{ width: `${country.youth.economicOpportunity}%` }}
            />
          </div>
        </div>
        <div>
          <p className="text-xs text-muted">Digital Participation</p>
          <p className="mt-1 text-2xl font-bold text-ink">
            {country.youth.digitalParticipation}
          </p>
          <div className="mt-1 h-1.5 w-full bg-surface">
            <div
              className="h-full bg-accent"
              style={{ width: `${country.youth.digitalParticipation}%` }}
            />
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-10 py-10">
        {/* Politics */}
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Politics
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">
                Government System
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {country.politics.description}
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">
                ASEAN Role
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {country.politics.aseanRole}
              </p>
            </div>
          </div>
        </section>

        {/* Law */}
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Law
          </h2>
          <p className="mt-2 text-sm text-muted">{country.law.overview}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {country.law.keyFrameworks.map((fw) => (
              <div key={fw} className="border border-border p-4">
                <p className="text-xs font-semibold text-ink">{fw}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-6 sm:grid-cols-3">
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Corporate Law</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {country.law.corporateLaw}
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Employment Law</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {country.law.employmentLaw}
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Data Protection</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {country.law.dataProtection}
              </p>
            </div>
          </div>
        </section>

        {/* Business */}
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Business
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Environment</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {country.business.environment}
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">
                Startup Ecosystem
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {country.business.startupEcosystem}
              </p>
            </div>
          </div>
        </section>

        {/* Youth */}
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Youth
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Key Concerns</h3>
              <ul className="mt-2 space-y-1">
                {country.youth.concerns.map((c) => (
                  <li key={c} className="text-xs text-muted">
                    • {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Policies</h3>
              <ul className="mt-2 space-y-1">
                {country.youth.policies.map((p) => (
                  <li key={p} className="text-xs text-muted">
                    • {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Digital */}
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Digital
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-3">
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Regulation</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {country.digital.regulation}
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">
                Data Protection
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {country.digital.dataProtection}
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">
                Digital Identity
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {country.digital.digitalIdentity}
              </p>
            </div>
          </div>
        </section>

        {/* ASEAN */}
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            ASEAN
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Role</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {country.asean.role}
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="text-sm font-semibold text-ink">Key Relationships</h3>
              <ul className="mt-2 space-y-1">
                {country.asean.keyRelationships.map((r) => (
                  <li key={r} className="text-xs text-muted">
                    • {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related Laws */}
        {countryLaws.length > 0 && (
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
              Relevant Laws
            </h2>
            <div className="mt-4 space-y-2">
              {countryLaws.map((law) => (
                <Link
                  key={law.id}
                  href={`/explore/law/${law.id}`}
                  className="block border border-border p-4 transition-colors hover:border-ink"
                >
                  <p className="text-sm font-semibold text-ink">{law.name}</p>
                  <p className="mt-1 text-xs text-muted">{law.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Research */}
        {research.length > 0 && (
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
              Research Findings
            </h2>
            <div className="mt-4 space-y-3">
              {research.map((r) => (
                <div key={r.id} className="border border-border p-4">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-ink">{r.title}</p>
                    {r.isDemo && (
                      <span className="bg-accent/20 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
                        DEMO
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted">{r.finding}</p>
                  <p className="mt-1 text-[10px] text-muted">{r.source}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Law vs Reality */}
        <LawVsReality countryCode={country.code} countryName={country.name} />
      </div>
    </div>
  );
}
