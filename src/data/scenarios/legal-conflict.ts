export interface LegalConflictNode {
  id: string;
  situation: string;
  options: LegalConflictOption[];
}

export interface LegalConflictOption {
  id: string;
  label: string;
  legalPrinciple: string;
  consequence: string;
  nextNode?: string;
  outcome?: LegalConflictOutcome;
}

export interface LegalConflictOutcome {
  title: string;
  description: string;
  legalPrinciple: string;
  lesson: string;
}

export const legalConflictNodes: Record<string, LegalConflictNode> = {
  start: {
    id: "start",
    situation: "You and a friend co-founded a technology startup 2 years ago. You own 60%, your friend owns 40%. Your friend has stopped contributing but refuses to leave or sell their shares.",
    options: [
      {
        id: "shareholder-agreement",
        label: "Check your shareholder agreement",
        legalPrinciple: "Shareholder agreements are the first line of defense in founder disputes.",
        consequence: "You review the agreement and find a vesting clause that requires 4 years for full ownership. Your friend only has 50% vested.",
        nextNode: "vesting",
      },
      {
        id: "board-meeting",
        label: "Call a board meeting",
        legalPrinciple: "Directors have fiduciary duties to the company, not to individual shareholders.",
        consequence: "You call a board meeting to address the situation. Your friend holds a board seat.",
        nextNode: "board",
      },
      {
        id: "buyout-offer",
        label: "Offer to buy them out",
        legalPrinciple: "Shareholders can negotiate voluntary transfers at agreed valuations.",
        consequence: "You offer to buy your friend's shares at market value. They demand 3x the offer.",
        nextNode: "valuation",
      },
    ],
  },
  vesting: {
    id: "vesting",
    situation: "The shareholder agreement has a 4-year vesting clause. Your friend has only completed 2 years (50% vested). This means they only own 20% of the company, not 40%.",
    options: [
      {
        id: "enforce-vesting",
        label: "Enforce the vesting clause",
        legalPrinciple: "Vesting clauses protect founders who contribute over time. Unvested shares can be forfeited.",
        consequence: "You invoke the vesting clause. Your friend's shares are reduced from 40% to 20%. They threaten legal action.",
        nextNode: "legal-threat",
      },
      {
        id: "negotiate",
        label: "Negotiate a modified exit",
        legalPrinciple: "Negotiated settlements are often faster and cheaper than litigation.",
        consequence: "You offer 25% (between vested and original) plus a 6-month consulting fee. Your friend considers.",
        nextNode: "settlement",
      },
    ],
  },
  board: {
    id: "board",
    situation: "At the board meeting, you propose removing your friend as a director for breach of fiduciary duty. The board is split 2-1 (you + 1 independent vs your friend).",
    options: [
      {
        id: "remove-director",
        label: "Vote to remove them as director",
        legalPrinciple: "Directors can be removed by majority shareholder vote in most jurisdictions.",
        consequence: "The board votes 2-1 to remove your friend as director. Your friend claims the vote is invalid.",
        nextNode: "legal-threat",
      },
      {
        id: "adjourn",
        label: "Adjourn and seek legal advice",
        legalPrinciple: "Corporate decisions should be made with proper legal guidance to avoid procedural errors.",
        consequence: "You adjourn the meeting and consult a corporate lawyer about proper procedures.",
        nextNode: "legal-advice",
      },
    ],
  },
  valuation: {
    id: "valuation",
    situation: "Your friend demands 3x the fair market value for their shares. You believe the valuation is inflated.",
    options: [
      {
        id: "independent-valuation",
        label: "Request independent valuation",
        legalPrinciple: "Independent valuations provide objective evidence for disputed share prices.",
        consequence: "You hire an independent valuer. The valuation comes in at 1.2x your offer. Your friend rejects it.",
        nextNode: "deadlock",
      },
      {
        id: "arbitration",
        label: "Propose arbitration",
        legalPrinciple: "Arbitration is faster and more confidential than court litigation for commercial disputes.",
        consequence: "You propose binding arbitration. Your friend agrees to a single arbitrator.",
        nextNode: "arbitration-outcome",
      },
    ],
  },
  "legal-threat": {
    id: "legal-threat",
    situation: "Your friend threatens to sue for wrongful termination and breach of shareholder agreement. Legal action could cost $50K-200K and take 1-3 years.",
    options: [
      {
        id: "settle",
        label: "Settle out of court",
        legalPrinciple: "Settlement avoids legal costs and uncertainty. Most commercial disputes settle before trial.",
        consequence: "You settle for 22% of shares plus a 12-month consulting agreement. Total cost: $30K.",
        outcome: {
          title: "Settlement Reached",
          description: "The dispute was resolved through negotiated settlement, avoiding costly litigation.",
          legalPrinciple: "Settlement agreements are binding contracts that resolve disputes without court intervention.",
          lesson: "Settlement is often the most practical outcome in founder disputes. Legal proceedings are expensive, time-consuming, and uncertain.",
        },
      },
      {
        id: "litigate",
        label: "Fight the lawsuit",
        legalPrinciple: "Courts can determine rights and obligations when parties cannot agree.",
        consequence: "The case goes to court. After 18 months and $120K in legal fees, the court rules in your favor based on the vesting clause.",
        outcome: {
          title: "Court Victory (Pyrrhic)",
          description: "You won the legal battle but the cost was significant — financially and in lost business focus.",
          legalPrinciple: "Court proceedings determine legal rights but cannot restore lost time, relationships, or business opportunities.",
          lesson: "Winning in court doesn't mean winning in business. The legal costs and distraction may have been worse than a compromise.",
        },
      },
    ],
  },
  settlement: {
    id: "settlement",
    situation: "Your friend accepts the modified exit: 25% of shares plus a 6-month consulting fee of $2K/month.",
    options: [
      {
        id: "execute",
        label: "Execute the agreement",
        legalPrinciple: "Written settlement agreements should be reviewed by both parties' lawyers before execution.",
        consequence: "Both lawyers review and approve the agreement. The transfer is completed in 30 days.",
        outcome: {
          title: "Clean Exit",
          description: "The dispute was resolved through fair negotiation. Both parties move on with clarity.",
          legalPrinciple: "Voluntary agreements, properly documented and executed, are the most efficient resolution mechanism.",
          lesson: "A slightly generous offer (25% vs 20% vested) saved $100K+ in legal costs and preserved a business relationship.",
        },
      },
    ],
  },
  "legal-advice": {
    id: "legal-advice",
    situation: "Your lawyer advises that: (1) the removal was procedurally correct, (2) but your friend could challenge it, (3) settlement is recommended.",
    options: [
      {
        id: "follow-advice",
        label: "Follow lawyer's recommendation",
        legalPrinciple: "Professional legal advice should inform but not dictate business decisions.",
        consequence: "You follow the advice and propose a negotiated exit. Your friend agrees to mediate.",
        nextNode: "settlement",
      },
    ],
  },
  deadlock: {
    id: "deadlock",
    situation: "Valuation dispute is deadlocked. Neither side will budge. The company is losing momentum.",
    options: [
      {
        id: "squeeze-out",
        label: "Pursue statutory squeeze-out",
        legalPrinciple: "In many jurisdictions, majority shareholders can force out minority shareholders with proper procedures and fair compensation.",
        consequence: "You initiate statutory squeeze-out proceedings. Your friend is offered fair value plus a 20% premium.",
        outcome: {
          title: "Statutory Squeeze-Out",
          description: "You used legal mechanisms to force a buyout at fair value. Your friend had no choice but to accept.",
          legalPrinciple: "Squeeze-out provisions protect majority shareholders while ensuring minority shareholders receive fair value.",
          lesson: "Legal mechanisms exist for exactly this situation. The premium (20%) makes the process legally defensible.",
        },
      },
      {
        id: "sell-company",
        label: "Sell the company",
        legalPrinciple: "Selling the company resolves all shareholder disputes by converting shares to cash.",
        consequence: "You receive acquisition offers. The sale resolves the dispute but you lose your company.",
        outcome: {
          title: "Company Sold",
          description: "The acquisition resolved the shareholder dispute but at the cost of your entrepreneurial vision.",
          legalPrinciple: "A sale of the company converts all shares to cash, resolving ownership disputes but ending the business.",
          lesson: "Sometimes the best outcome is a clean break. The sale value included a premium for resolving the dispute.",
        },
      },
    ],
  },
  "arbitration-outcome": {
    id: "arbitration-outcome",
    situation: "The arbitrator rules that your friend's shares should be valued at 1.1x fair market value — close to your offer.",
    options: [
      {
        id: "accept-ruling",
        label: "Accept the arbitration ruling",
        legalPrinciple: "Arbitration awards are binding and enforceable in most jurisdictions.",
        consequence: "You accept the ruling. Your friend's shares are bought at 1.1x. The dispute is resolved in 3 months.",
        outcome: {
          title: "Arbitration Resolution",
          description: "Binding arbitration resolved the dispute quickly and fairly.",
          legalPrinciple: "Arbitration is final and binding, providing certainty that court proceedings cannot guarantee.",
          lesson: "Arbitration was faster (3 months vs 18 months in court) and cheaper ($15K vs $120K) than litigation.",
        },
      },
    ],
  },
};
