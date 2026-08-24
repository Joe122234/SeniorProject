import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the ASEAN Youth, Law & Regional Futures research platform.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        About
      </h1>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            The Platform
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            ASEAN Youth, Law & Regional Futures is an interactive research
            platform that lets young people explore how ASEAN&apos;s laws, political
            institutions, and business environments affect their opportunities.
            It uses original youth research, data visualization, simulations, and
            source-grounded AI to make those systems understandable.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Research Question
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <strong>Primary:</strong> How can ASEAN&apos;s legal and political
            institutions better enable young people to participate in the
            region&apos;s economic, civic, and digital future?
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Three Disciplines
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="border border-border p-5">
              <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
                Law
              </h3>
              <p className="mt-2 text-xs text-muted">
                Legal frameworks, corporate regulation, employment law, data
                protection, intellectual property, and comparative law.
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
                Political Science
              </h3>
              <p className="mt-2 text-xs text-muted">
                ASEAN institutions, governance, regional cooperation, policy
                processes, and youth participation.
              </p>
            </div>
            <div className="border border-border p-5">
              <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-ink">
                Technology
              </h3>
              <p className="mt-2 text-xs text-muted">
                Data architecture, interactive visualization, knowledge graphs,
                simulations, and AI research tools.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            How It Works
          </h2>
          <div className="mt-4 space-y-4">
            {[
              {
                step: "Explore",
                desc: "Navigate the ASEAN map and discover countries, laws, and institutions.",
              },
              {
                step: "Compare",
                desc: "See how different countries approach the same issue. Understand why.",
              },
              {
                step: "Simulate",
                desc: "Put yourself inside the system. Test how legal and political decisions play out.",
              },
              {
                step: "Question",
                desc: "Use the Research Desk to dig deeper. AI-powered answers grounded in evidence.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center bg-ink text-xs font-bold text-bg">
                  {item.step[0]}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    {item.step}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Important Notes
          </h2>
          <div className="mt-4 space-y-3">
            <div className="border border-accent/30 bg-accent/5 p-4">
              <p className="text-xs font-semibold text-accent">
                DEMONSTRATION DATA
              </p>
              <p className="mt-1 text-xs text-muted">
                This platform currently operates on structured demonstration
                data. All country profiles, laws, and research findings are
                fictional representations created for development purposes.
              </p>
            </div>
            <div className="border border-border p-4">
              <p className="text-xs font-semibold text-ink">
                NOT LEGAL ADVICE
              </p>
              <p className="mt-1 text-xs text-muted">
                All information on this platform is for educational and research
                purposes only. It does not constitute legal, financial, or
                professional advice.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-border pt-8">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            Senior Project
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This platform was developed as a senior project, combining research
            in law, political science, and technology to create an interactive
            tool for understanding how ASEAN institutions affect young people.
          </p>
        </section>
      </div>
    </div>
  );
}
