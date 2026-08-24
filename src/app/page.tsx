import Link from "next/link";
import Hero from "@/components/home/Hero";
import PerspectivePicker from "@/components/home/PerspectivePicker";

const features = [
  {
    href: "/explore",
    title: "ASEAN Explorer",
    description:
      "Interactive map of Southeast Asia. Click any country to explore its legal, political, and youth landscape.",
  },
  {
    href: "/compare",
    title: "Country Comparator",
    description:
      "Compare up to 4 ASEAN countries across 10 dimensions. Understand why they differ — not just that they do.",
  },
  {
    href: "/graph",
    title: "Knowledge Graph",
    description:
      "Visualize how laws, policies, businesses, and youth issues connect across the ASEAN region.",
  },
  {
    href: "/explore/law",
    title: "Law Explorer",
    description:
      "Browse legal frameworks across ASEAN. Understand who laws affect and what problems they address.",
  },
  {
    href: "/ai",
    title: "Research Desk",
    description:
      "AI-powered research assistant grounded in our database. Ask questions, get sourced answers.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <PerspectivePicker />

      {/* Featured sections */}
      <section className="border-b border-border bg-bg">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-ink sm:text-3xl">
            Start exploring.
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                className="group block border border-border p-6 transition-colors hover:border-ink"
              >
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {f.description}
                </p>
                <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-accent">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink text-bg">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">
            How the platform works.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-4">
            {[
              { step: "01", title: "Explore", desc: "Navigate the ASEAN map and discover countries, laws, and institutions." },
              { step: "02", title: "Compare", desc: "See how different countries approach the same issue. Understand why." },
              { step: "03", title: "Simulate", desc: "Put yourself inside the system. Test how legal and political decisions play out." },
              { step: "04", title: "Question", desc: "Use the Research Desk to dig deeper. AI-powered answers grounded in evidence." },
            ].map((item) => (
              <div key={item.step}>
                <p className="text-xs font-semibold text-accent">{item.step}</p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-bg/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo notice */}
      <section className="border-t border-border bg-bg">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-muted">
            <span className="font-semibold text-accent">DEMONSTRATION DATA</span> — This platform operates on structured demo data for development purposes.
            All country profiles, laws, and research findings are fictional representations.
          </p>
        </div>
      </section>
    </>
  );
}
