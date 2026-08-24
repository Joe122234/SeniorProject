import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
              ASEAN Youth, Law & Regional Futures
            </h3>
            <p className="mt-2 max-w-md text-sm text-muted">
              An interactive research platform exploring how law, politics, business,
              and technology shape the lives of young people across Southeast Asia.
            </p>
            <p className="mt-3 text-xs text-muted">
              <span className="font-medium text-accent">DEMO DATA</span> — All data shown is for demonstration purposes.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Platform
            </h4>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/explore", label: "Explore" },
                { href: "/compare", label: "Compare" },
                { href: "/graph", label: "Knowledge Graph" },
                { href: "/ai", label: "Research Desk" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Research
            </h4>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/research", label: "Methodology" },
                { href: "/about", label: "About" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs text-muted">
            Senior Project — ASEAN Youth, Law & Regional Futures. Built for academic research purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
