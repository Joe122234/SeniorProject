"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const perspectives = [
  {
    id: "law",
    label: "LAW",
    description:
      "Explore how legal frameworks affect young workers, entrepreneurs, consumers, and digital citizens across ASEAN.",
    color: "bg-ink",
  },
  {
    id: "politics",
    label: "POLITICS",
    description:
      "See how ASEAN institutions make decisions and where youth participation fits in regional governance.",
    color: "bg-ink",
  },
  {
    id: "business",
    label: "BUSINESS",
    description:
      "Understand how corporate regulation, employment law, and investment rules shape opportunities for young people.",
    color: "bg-ink",
  },
  {
    id: "youth",
    label: "YOUTH",
    description:
      "Discover the real concerns, experiences, and aspirations of young people living in Southeast Asia.",
    color: "bg-ink",
  },
  {
    id: "technology",
    label: "TECHNOLOGY",
    description:
      "Examine how digital regulation, data protection, and technology policy affect the next generation.",
    color: "bg-ink",
  },
];

export default function PerspectivePicker() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = perspectives.find((p) => p.id === selected);

  return (
    <section className="border-b border-border bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-ink sm:text-3xl">
          Choose your perspective.
        </h2>
        <p className="mt-2 text-sm text-muted">
          I am interested in...
        </p>

        {/* Perspective buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          {perspectives.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(selected === p.id ? null : p.id)}
              className={cn(
                "px-5 py-2.5 text-sm font-semibold transition-all",
                selected === p.id
                  ? "bg-ink text-bg"
                  : "border border-border text-ink hover:border-ink"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Dynamic content */}
        {active && (
          <div className="mt-8 border-l-2 border-accent pl-6">
            <p className="text-base leading-relaxed text-muted">
              {active.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
