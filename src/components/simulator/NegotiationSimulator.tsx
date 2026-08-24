"use client";

import { useState } from "react";
import {
  negotiationCountries,
  negotiationRounds,
  calculateNegotiationOutcome,
  type NegotiationCountry,
} from "@/data/scenarios/negotiation";
import { cn } from "@/lib/utils";

export default function NegotiationSimulator() {
  const [phase, setPhase] = useState<"intro" | "negotiating" | "results">("intro");
  const [currentRound, setCurrentRound] = useState(0);
  const [choices, setChoices] = useState<string[]>([]);
  const [relationships, setRelationships] = useState<Record<string, number>>({
    indonesia: 0,
    philippines: 0,
    singapore: 0,
    malaysia: 0,
    vietnam: 0,
  });
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);

  const playerCountry: NegotiationCountry = {
    id: "thailand",
    name: "Thailand",
    flag: "🇹🇭",
    position: "Balanced approach with emphasis on regional cooperation",
    interests: ["Regional economic integration", "Youth employment", "Digital economy", "Sovereignty protection"],
    redLines: ["No mandatory funding without national approval", "No binding enforcement that overrides domestic law"],
    flexibility: 60,
    openingStatement: "Thailand believes in consensus-based solutions that respect national sovereignty while addressing youth employment challenges across the region.",
  };

  const startNegotiation = () => {
    setPhase("negotiating");
    setCurrentRound(0);
    setChoices([]);
    setRelationships({ indonesia: 0, philippines: 0, singapore: 0, malaysia: 0, vietnam: 0 });
    setMessages([
      { sender: "moderator", text: "ASEAN Youth Employment Framework negotiations begin. Thailand holds the chair." },
      ...negotiationCountries.map((c) => ({ sender: c.id, text: c.openingStatement })),
    ]);
  };

  const handleChoice = (choiceIndex: number) => {
    const round = negotiationRounds[currentRound];
    const choice = round.options[choiceIndex];

    const newChoices = [...choices, choice.id];
    setChoices(newChoices);

    const newRelationships = { ...relationships };
    Object.entries(choice.affectsRelationships).forEach(([country, delta]) => {
      newRelationships[country] = (newRelationships[country] || 0) + delta;
    });
    setRelationships(newRelationships);

    const newMessages = [
      ...messages,
      { sender: "thailand", text: choice.response },
    ];

    // Simulate responses
    negotiationCountries.forEach((c) => {
      const sentiment = newRelationships[c.id] || 0;
      if (sentiment > 10) {
        newMessages.push({ sender: c.id, text: `We appreciate Thailand's constructive approach.` });
      } else if (sentiment < -10) {
        newMessages.push({ sender: c.id, text: `We have concerns about this direction.` });
      } else {
        newMessages.push({ sender: c.id, text: `We will consider this proposal carefully.` });
      }
    });

    setMessages(newMessages);

    if (currentRound < negotiationRounds.length - 1) {
      setCurrentRound(currentRound + 1);
    } else {
      setPhase("results");
    }
  };

  const outcome = phase === "results" ? calculateNegotiationOutcome(choices, relationships) : null;

  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
          ASEAN Negotiation Simulator
        </h1>
        <p className="mt-2 text-sm text-muted">
          You are Thailand. Negotiate the Regional Youth Employment Framework
          with 5 other ASEAN members.
        </p>

        <div className="mt-8 border border-border p-5">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
            Your Role: Thailand 🇹🇭
          </h2>
          <p className="mt-2 text-sm text-muted">{playerCountry.position}</p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-ink">Interests</p>
              <ul className="mt-1 space-y-0.5">
                {playerCountry.interests.map((i) => (
                  <li key={i} className="text-xs text-muted">• {i}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink">Red Lines</p>
              <ul className="mt-1 space-y-0.5">
                {playerCountry.redLines.map((r) => (
                  <li key={r} className="text-xs text-accent">• {r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-ink">Other Delegations</h3>
          <div className="mt-3 space-y-3">
            {negotiationCountries.map((c) => (
              <div key={c.id} className="border border-border p-3">
                <p className="text-xs font-semibold text-ink">
                  {c.flag} {c.name}
                </p>
                <p className="mt-0.5 text-[10px] text-muted">{c.position}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={startNegotiation}
          className="mt-8 w-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-ink/90"
        >
          Begin Negotiations →
        </button>
      </div>
    );
  }

  if (phase === "negotiating") {
    const round = negotiationRounds[currentRound];
    const totalRound = negotiationRounds.length;

    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Round {currentRound + 1} of {totalRound}</span>
          </div>
          <div className="mt-2 h-1 w-full bg-surface">
            <div className="h-full bg-accent transition-all" style={{ width: `${((currentRound + 1) / totalRound) * 100}%` }} />
          </div>
        </div>

        {/* Chat log */}
        <div className="border border-border p-4 max-h-64 overflow-y-auto">
          {messages.map((msg, i) => {
            const sender = msg.sender === "thailand" ? playerCountry :
              msg.sender === "moderator" ? { name: "Moderator", flag: "📋" } :
              negotiationCountries.find((c) => c.id === msg.sender) ?? { name: msg.sender, flag: "?" };
            return (
              <div key={i} className={cn("mb-3", msg.sender === "thailand" && "text-right")}>
                <p className="text-[10px] font-semibold text-ink">
                  {sender.flag} {sender.name}
                </p>
                <p className={cn(
                  "mt-0.5 inline-block max-w-[80%] px-3 py-1.5 text-xs text-left",
                  msg.sender === "thailand" ? "bg-ink text-bg" : "bg-surface text-ink"
                )}>
                  {msg.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Current round */}
        <div className="mt-6 border border-accent p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Round {currentRound + 1}: {round.title}
          </p>
          <p className="mt-2 text-sm text-ink">{round.prompt}</p>
        </div>

        {/* Options */}
        <div className="mt-4 space-y-3">
          {round.options.map((opt, i) => (
            <button
              key={opt.id}
              onClick={() => handleChoice(i)}
              className="w-full border border-border p-4 text-left transition-colors hover:border-ink"
            >
              <p className="text-sm font-semibold text-ink">{opt.label}</p>
              <p className="mt-1 text-xs text-muted">{opt.description}</p>
            </button>
          ))}
        </div>

        {/* Relationship scores */}
        <div className="mt-6 border border-border p-4">
          <p className="text-xs font-semibold text-ink">Relationship Scores</p>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {negotiationCountries.map((c) => (
              <div key={c.id} className="text-center">
                <p className="text-[10px] text-muted">{c.flag}</p>
                <div className="mt-1 h-1 w-full bg-surface">
                  <div
                    className={cn(
                      "h-full",
                      (relationships[c.id] ?? 0) > 0 ? "bg-green-500" : (relationships[c.id] ?? 0) < 0 ? "bg-red-500" : "bg-gray-300"
                    )}
                    style={{ width: `${Math.min(100, Math.abs((relationships[c.id] ?? 0) + 20) * 2.5)}%` }}
                  />
                </div>
                <p className="mt-0.5 text-[10px] font-semibold text-ink">{relationships[c.id] ?? 0}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Negotiation Complete
      </h1>

      {outcome && (
        <>
          <div className={cn(
            "mt-6 border p-5",
            outcome.type === "consensus" ? "border-green-500 bg-green-50" :
            outcome.type === "partial" ? "border-yellow-500 bg-yellow-50" :
            "border-red-500 bg-red-50"
          )}>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Outcome
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-ink">
              {outcome.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{outcome.description}</p>
          </div>

          <div className="mt-6 border border-border p-5">
            <h3 className="text-sm font-semibold text-ink">Key Factors</h3>
            <ul className="mt-2 space-y-1">
              {outcome.factors.map((f, i) => (
                <li key={i} className="text-xs text-muted">• {f}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border border-accent/30 bg-accent/5 p-5">
            <h3 className="text-sm font-semibold text-ink">Lessons</h3>
            <ul className="mt-2 space-y-1">
              {outcome.lessons.map((l, i) => (
                <li key={i} className="text-xs text-muted">• {l}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border border-border p-5">
            <h3 className="text-sm font-semibold text-ink">Final Relationship Scores</h3>
            <div className="mt-3 space-y-2">
              {negotiationCountries.map((c) => (
                <div key={c.id} className="flex items-center gap-3">
                  <span className="w-20 text-xs">{c.flag} {c.name}</span>
                  <div className="flex-1 h-1.5 bg-surface">
                    <div
                      className={cn(
                        "h-full",
                        (relationships[c.id] ?? 0) > 0 ? "bg-green-500" : "bg-red-500"
                      )}
                      style={{ width: `${Math.min(100, Math.abs((relationships[c.id] ?? 0) + 20) * 2.5)}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-xs font-semibold text-ink">{relationships[c.id] ?? 0}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setPhase("intro")}
              className="border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
            >
              Negotiate Again
            </button>
          </div>
        </>
      )}
    </div>
  );
}
