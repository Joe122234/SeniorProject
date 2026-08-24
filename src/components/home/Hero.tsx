import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        {/* Eyebrow */}
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          ASEAN Youth × Law × Politics × Technology
        </p>

        {/* Headline */}
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
          The rules shaping
          <br />
          Southeast Asia&apos;s next generation.
        </h1>

        {/* Subheading */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Explore how laws, political institutions, businesses, and regional
          cooperation shape the lives and opportunities of young people across
          ASEAN.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-bg bg-ink transition-colors hover:bg-ink/90"
          >
            Explore ASEAN
          </Link>
          <Link
            href="/ai"
            className="inline-flex items-center border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            Enter the Research Lab
          </Link>
        </div>

        {/* Stats strip */}
        <div className="mt-16 flex gap-8 border-t border-border pt-8">
          <div>
            <p className="text-2xl font-bold text-ink">10</p>
            <p className="text-xs text-muted">Countries</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-ink">3</p>
            <p className="text-xs text-muted">Disciplines</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-ink">1</p>
            <p className="text-xs text-muted">Region</p>
          </div>
        </div>
      </div>
    </section>
  );
}
