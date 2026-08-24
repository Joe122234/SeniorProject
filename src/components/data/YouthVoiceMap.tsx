"use client";

import { useState } from "react";
import { surveyResponses, surveyTopics, getResponsesByCountry, getAverageByCountry } from "@/data/survey-responses";
import { countries } from "@/data/countries";
import { cn } from "@/lib/utils";

export default function YouthVoiceMap() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const filtered = selectedTopic
    ? surveyResponses.filter((r) => r.topic === selectedTopic)
    : surveyResponses;

  const countryData = countries.map((c) => ({
    country: c,
    responses: getResponsesByCountry(c.code),
    average: getAverageByCountry(c.code),
  })).filter((d) => d.responses.length > 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Youth Voice Map
      </h1>
      <p className="mt-2 text-sm text-muted">
        Anonymous survey responses from young people across ASEAN. Click a country
        to explore their concerns.
      </p>
      <p className="mt-1 text-xs text-accent">
        DEMO DATA — All responses are fictional.
      </p>

      {/* Topic filter */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedTopic(null)}
          className={cn(
            "px-3 py-1.5 text-xs font-semibold transition-all",
            !selectedTopic ? "bg-ink text-bg" : "border border-border text-ink hover:border-ink"
          )}
        >
          All Topics
        </button>
        {surveyTopics.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTopic(t)}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold transition-all",
              selectedTopic === t ? "bg-ink text-bg" : "border border-border text-ink hover:border-ink"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Country grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {countryData.map((d) => (
          <button
            key={d.country.id}
            onClick={() => setSelectedCountry(selectedCountry === d.country.id ? null : d.country.id)}
            className={cn(
              "border p-4 text-left transition-colors",
              selectedCountry === d.country.id
                ? "border-ink bg-ink text-bg"
                : "border-border hover:border-ink"
            )}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">
                {d.country.flag} {d.country.name}
              </p>
              <span className="text-lg font-bold">{d.average}</span>
            </div>
            <div className="mt-2 h-2 w-full bg-surface">
              <div
                className="h-full bg-accent"
                style={{ width: `${d.average * 10}%` }}
              />
            </div>
            <p className={cn("mt-1 text-[10px]", selectedCountry === d.country.id ? "text-bg/70" : "text-muted")}>
              {d.responses.length} responses
            </p>
          </button>
        ))}
      </div>

      {/* Country detail */}
      {selectedCountry && (
        <div className="mt-8 border border-border p-6">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            {countries.find((c) => c.id === selectedCountry)?.flag}{" "}
            {countries.find((c) => c.id === selectedCountry)?.name}
          </h2>
          <div className="mt-4 space-y-3">
            {getResponsesByCountry(
              countries.find((c) => c.id === selectedCountry)?.code ?? ""
            )
              .filter((r) => !selectedTopic || r.topic === selectedTopic)
              .map((r) => (
                <div key={r.id} className="border border-border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-ink">{r.topic}</p>
                    <div className="flex items-center gap-1">
                      <div className="h-1.5 w-16 bg-surface">
                        <div
                          className="h-full bg-accent"
                          style={{ width: `${r.level * 10}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-ink">{r.level}/10</span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-muted">{r.concern}</p>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Concern distribution */}
      <div className="mt-10 border border-border p-6">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
          Concern Distribution by Topic
        </h2>
        <div className="mt-4 space-y-3">
          {surveyTopics.map((topic) => {
            const topicResponses = surveyResponses.filter((r) => r.topic === topic);
            const avg = topicResponses.length > 0
              ? Math.round(topicResponses.reduce((a, b) => a + b.level, 0) / topicResponses.length)
              : 0;
            return (
              <div key={topic} className="flex items-center gap-3">
                <span className="w-32 text-xs font-medium text-ink">{topic}</span>
                <div className="flex-1 h-4 bg-surface">
                  <div className="h-full bg-accent" style={{ width: `${avg * 10}%` }} />
                </div>
                <span className="w-8 text-right text-xs font-bold text-ink">{avg}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
