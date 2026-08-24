"use client";

import { useState } from "react";
import Link from "next/link";
import { laws, lawCategories } from "@/data/laws";
import { cn } from "@/lib/utils";

export default function LawExplorer() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? laws.filter((l) => l.category === activeCategory)
    : laws;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Law Explorer
      </h1>
      <p className="mt-2 text-sm text-muted">
        Browse legal frameworks across ASEAN. Understand who laws affect and what
        problems they address.
      </p>

      {/* Category filter */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory(null)}
          className={cn(
            "px-3 py-1.5 text-xs font-semibold transition-all",
            !activeCategory
              ? "bg-ink text-bg"
              : "border border-border text-ink hover:border-ink"
          )}
        >
          All ({laws.length})
        </button>
        {lawCategories
          .filter((c) => c.count > 0)
          .map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-3 py-1.5 text-xs font-semibold transition-all",
                activeCategory === cat.id
                  ? "bg-ink text-bg"
                  : "border border-border text-ink hover:border-ink"
              )}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
      </div>

      {/* Laws grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((law) => (
          <Link
            key={law.id}
            href={`/explore/law/${law.id}`}
            className="group block border border-border p-5 transition-colors hover:border-ink"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{getCategoryIcon(law.category)}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                {law.category}
              </span>
            </div>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-semibold text-ink group-hover:text-accent transition-colors">
              {law.name}
            </h3>
            <p className="mt-1 text-xs text-muted">{law.country}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-3">
              {law.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-1">
              {law.whoIsAffected.slice(0, 2).map((w) => (
                <span
                  key={w}
                  className="bg-surface px-1.5 py-0.5 text-[10px] text-muted"
                >
                  {w}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    corporate: "⚖️",
    employment: "👷",
    digital: "💻",
    privacy: "🔒",
    ip: "📝",
    consumer: "🛒",
    youth: "👥",
    investment: "💰",
  };
  return icons[category] ?? "📄";
}
