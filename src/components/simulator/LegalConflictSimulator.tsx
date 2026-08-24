"use client";

import { useState } from "react";
import { legalConflictNodes, type LegalConflictOutcome } from "@/data/scenarios/legal-conflict";
import { cn } from "@/lib/utils";

export default function LegalConflictSimulator() {
  const [currentNodeId, setCurrentNodeId] = useState("start");
  const [path, setPath] = useState<{ nodeId: string; choiceLabel: string }[]>([]);
  const [outcome, setOutcome] = useState<LegalConflictOutcome | null>(null);

  const currentNode = legalConflictNodes[currentNodeId];

  const handleChoice = (choiceIndex: number) => {
    if (!currentNode) return;
    const choice = currentNode.options[choiceIndex];

    setPath((prev) => [...prev, { nodeId: currentNodeId, choiceLabel: choice.label }]);

    if (choice.outcome) {
      setOutcome(choice.outcome);
    } else if (choice.nextNode) {
      setCurrentNodeId(choice.nextNode);
    }
  };

  const resetSimulation = () => {
    setCurrentNodeId("start");
    setPath([]);
    setOutcome(null);
  };

  if (outcome) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
          Dispute Resolved
        </h1>

        <div className="mt-6 border border-accent p-5">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
            {outcome.title}
          </h2>
          <p className="mt-2 text-sm text-muted">{outcome.description}</p>
        </div>

        <div className="mt-6 border border-border p-5">
          <h3 className="text-sm font-semibold text-ink">Legal Principle</h3>
          <p className="mt-2 text-sm text-muted">{outcome.legalPrinciple}</p>
        </div>

        <div className="mt-6 border border-accent/30 bg-accent/5 p-5">
          <h3 className="text-sm font-semibold text-ink">What You Learned</h3>
          <p className="mt-2 text-sm text-muted">{outcome.lesson}</p>
        </div>

        <div className="mt-6 border border-border p-5">
          <h3 className="text-sm font-semibold text-ink">Your Path</h3>
          <div className="mt-3 space-y-2">
            {path.map((p, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center bg-ink text-[10px] font-bold text-bg">
                  {i + 1}
                </div>
                <p className="text-xs text-muted">{p.choiceLabel}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={resetSimulation}
            className="border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            Try a Different Path
          </button>
        </div>
      </div>
    );
  }

  if (!currentNode) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Legal Conflict Simulator
      </h1>
      <p className="mt-2 text-sm text-muted">
        Two founders disagree about ownership. Navigate the legal system to
        resolve the dispute.
      </p>

      {/* Progress */}
      <div className="mt-6 flex gap-2">
        {path.map((_, i) => (
          <div key={i} className="h-1 flex-1 bg-accent" />
        ))}
        <div className="h-1 flex-1 bg-surface" />
      </div>

      {/* Situation */}
      <div className="mt-6 border border-border p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Situation
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          {currentNode.situation}
        </p>
      </div>

      {/* Choices */}
      <div className="mt-6 space-y-3">
        {currentNode.options.map((choice, i) => (
          <button
            key={choice.id}
            onClick={() => handleChoice(i)}
            className="w-full border border-border p-4 text-left transition-colors hover:border-ink"
          >
            <p className="text-sm font-semibold text-ink">{choice.label}</p>
            <p className="mt-1 text-xs text-muted">{choice.consequence}</p>
            <div className="mt-2 border-t border-border pt-2">
              <p className="text-[10px] text-accent">
                Legal principle: {choice.legalPrinciple}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
