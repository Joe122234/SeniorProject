export interface NegotiationCountry {
  id: string;
  name: string;
  flag: string;
  position: string;
  interests: string[];
  redLines: string[];
  flexibility: number; // 0-100
  openingStatement: string;
}

export interface NegotiationRound {
  id: number;
  title: string;
  prompt: string;
  options: NegotiationOption[];
}

export interface NegotiationOption {
  id: string;
  label: string;
  description: string;
  affectsConsensus: number; // -100 to +100
  affectsRelationships: Record<string, number>;
  response: string;
}

export interface NegotiationOutcome {
  type: "consensus" | "partial" | "deadlock";
  title: string;
  description: string;
  factors: string[];
  lessons: string[];
}

export const negotiationCountries: NegotiationCountry[] = [
  {
    id: "singapore",
    name: "Singapore",
    flag: "🇸🇬",
    position: "Market-led approach with minimal regulation",
    interests: ["Economic competitiveness", "Business environment", "Digital economy", "Free movement of skilled labor"],
    redLines: ["No mandatory funding contributions", "No binding quotas on private sector"],
    flexibility: 60,
    openingStatement: "Singapore believes the best way to help youth is to create a dynamic economy. We support voluntary frameworks and market-based solutions. Mandatory requirements will stifle innovation.",
  },
  {
    id: "malaysia",
    name: "Malaysia",
    flag: "🇲🇾",
    position: "Balanced approach with Islamic finance integration",
    interests: ["Halal economy", "Islamic finance", "Education quality", "Regional connectivity"],
    redLines: ["Must respect national religious and cultural values", "No interference in domestic education policy"],
    flexibility: 55,
    openingStatement: "Malaysia supports regional youth employment initiatives but insists on flexibility for national implementation. We also believe Islamic finance mechanisms should be included as an option.",
  },
  {
    id: "indonesia",
    name: "Indonesia",
    flag: "🇮🇩",
    position: "Strong regional framework with national implementation",
    interests: ["Youth employment (largest youth population)", "Digital economy", "Domestic market protection", "Skills development"],
    redLines: ["Must address Indonesia's specific scale challenges", "No framework that disadvantages Indonesian SMEs"],
    flexibility: 50,
    openingStatement: "With 43 million young people, Indonesia has the most at stake. We need a framework that works at scale and provides real resources, not just declarations.",
  },
  {
    id: "philippines",
    name: "Philippines",
    flag: "🇵🇭",
    position: "Rights-based approach with strong enforcement",
    interests: ["Worker protections", "Overseas employment standards", "Youth rights", "Digital inclusion"],
    redLines: ["Must include worker protection standards", "Cannot undermine existing labor rights"],
    flexibility: 45,
    openingStatement: "The Philippines believes any youth employment framework must center on worker rights and protections. We've seen too many frameworks that prioritize business interests over young workers.",
  },
  {
    id: "vietnam",
    name: "Vietnam",
    flag: "🇻🇳",
    position: "Practical implementation with capacity building",
    interests: ["Skills development", "Foreign investment attraction", "Manufacturing sector", "Technology transfer"],
    redLines: ["Must be compatible with Vietnam's socialist-oriented market economy", "No binding commitments that exceed implementation capacity"],
    flexibility: 55,
    openingStatement: "Vietnam supports practical cooperation that builds capacity. We need technical assistance and training programmes, not just policy frameworks.",
  },
];

export const negotiationRounds: NegotiationRound[] = [
  {
    id: 1,
    title: "Opening Positions",
    prompt: "You are Thailand. Present your opening position on the Regional Youth Employment Framework. What do you want?",
    options: [
      {
        id: "broad-vision",
        label: "Present a broad, inclusive vision",
        description: "Emphasize shared benefits and flexibility. Try to build consensus early.",
        affectsConsensus: 15,
        affectsRelationships: { indonesia: 5, philippines: 5, singapore: 10, malaysia: 5, vietnam: 5 },
        response: "Thailand proposes a framework focused on skills recognition, digital literacy, and entrepreneurship support — with national flexibility for implementation.",
      },
      {
        id: "specific-demands",
        label: "Lead with specific demands",
        description: "Push for concrete commitments on skills certification and funding.",
        affectsConsensus: -10,
        affectsRelationships: { indonesia: -5, philippines: 10, singapore: -10, malaysia: 0, vietnam: 5 },
        response: "Thailand demands mandatory skills certification recognition and a regional fund for youth entrepreneurship.",
      },
      {
        id: "listening",
        label: "Listen first, respond later",
        description: "Let others speak. Show willingness to accommodate diverse positions.",
        affectsConsensus: 10,
        affectsRelationships: { indonesia: 10, philippines: 5, singapore: 5, malaysia: 10, vietnam: 10 },
        response: "Thailand believes we should first understand each country's unique challenges before proposing solutions.",
      },
    ],
  },
  {
    id: 2,
    title: "The Funding Question",
    prompt: "Indonesia proposes a $500M regional fund. Singapore objects to mandatory contributions. How does Thailand respond?",
    options: [
      {
        id: "compromise-fund",
        label: "Propose a smaller voluntary fund",
        description: "Bridge the gap with a modest voluntary fund plus private sector co-financing.",
        affectsConsensus: 20,
        affectsRelationships: { indonesia: -5, philippines: 5, singapore: 15, malaysia: 10, vietnam: 10 },
        response: "Thailand suggests a $100M voluntary fund with matching private sector contributions. This respects sovereignty while providing real resources.",
      },
      {
        id: "support-indonesia",
        label: "Support Indonesia's proposal",
        description: "Back the larger fund to build solidarity with the largest ASEAN member.",
        affectsConsensus: -15,
        affectsRelationships: { indonesia: 15, philippines: 10, singapore: -20, malaysia: 0, vietnam: 5 },
        response: "Thailand supports Indonesia's proposal. A meaningful fund requires meaningful contributions.",
      },
      {
        id: "redirect",
        label: "Redirect to technical cooperation",
        description: "Suggest focusing on technical assistance instead of a large fund.",
        affectsConsensus: 5,
        affectsRelationships: { indonesia: -10, philippines: 0, singapore: 10, malaysia: 5, vietnam: 15 },
        response: "Thailand proposes we focus on technical cooperation and capacity building programmes rather than a large central fund.",
      },
    ],
  },
  {
    id: 3,
    title: "Enforcement Mechanism",
    prompt: "The Philippines pushes for binding enforcement. Singapore and Vietnam resist. What does Thailand propose?",
    options: [
      {
        id: "peer-review",
        label: "Peer review mechanism",
        description: "Annual peer review of each country's implementation. Public reporting but no penalties.",
        affectsConsensus: 25,
        affectsRelationships: { indonesia: 10, philippines: -5, singapore: 10, malaysia: 10, vietnam: 10 },
        response: "Thailand proposes an annual peer review mechanism. Transparency creates accountability without threatening sovereignty.",
      },
      {
        id: "voluntary-reporting",
        label: "Voluntary reporting only",
        description: "Countries report progress voluntarily. No mandatory requirements.",
        affectsConsensus: 10,
        affectsRelationships: { indonesia: 0, philippines: -15, singapore: 15, malaysia: 5, vietnam: 15 },
        response: "Thailand supports voluntary reporting. We should trust each country to implement according to their national context.",
      },
      {
        id: "binding-with-flexibility",
        label: "Binding targets with flexibility",
        description: "Set binding targets but allow countries to choose their own implementation paths.",
        affectsConsensus: 5,
        affectsRelationships: { indonesia: 5, philippines: 10, singapore: -5, malaysia: 0, vietnam: -5 },
        response: "Thailand supports binding targets on outcomes but flexibility on how each country achieves them.",
      },
    ],
  },
  {
    id: 4,
    title: "Final Negotiation",
    prompt: "Deadlock is imminent. Singapore threatens to block consensus. What does Thailand do?",
    options: [
      {
        id: "emergency-compromise",
        label: "Broker an emergency compromise",
        description: "Propose a watered-down framework with voluntary targets and a review in 3 years.",
        affectsConsensus: 30,
        affectsRelationships: { indonesia: -5, philippines: 0, singapore: 15, malaysia: 10, vietnam: 10 },
        response: "Thailand proposes: voluntary targets, annual reporting, a $50M seed fund, and a mandatory review in 3 years to assess progress and adjust.",
      },
      {
        id: "walk-away",
        label: "Threaten to walk away",
        description: "Signal that Thailand won't accept a weak framework. Raise the stakes.",
        affectsConsensus: -20,
        affectsRelationships: { indonesia: 5, philippines: 5, singapore: -10, malaysia: -5, vietnam: 0 },
        response: "Thailand makes clear it cannot accept a framework without meaningful commitments. A weak framework is worse than no framework.",
      },
      {
        id: "bilateral-side",
        label: "Propose bilateral side agreements",
        description: "Accept a weak multilateral framework but pursue stronger bilateral agreements with like-minded countries.",
        affectsConsensus: 15,
        affectsRelationships: { indonesia: 0, philippines: 5, singapore: 10, malaysia: 5, vietnam: 5 },
        response: "Thailand accepts the multilateral framework but proposes bilateral agreements among willing countries for deeper cooperation.",
      },
    ],
  },
];

export function calculateNegotiationOutcome(
  choices: string[],
  relationships: Record<string, number>
): NegotiationOutcome {
  const totalConsensus = Object.values(relationships).reduce((a, b) => a + b, 0);

  if (totalConsensus > 40) {
    return {
      type: "consensus",
      title: "ASEAN Consensus Achieved",
      description: "Through skillful negotiation and compromise, ASEAN members reached consensus on the Regional Youth Employment Framework.",
      factors: [
        "Thailand's mediating role was critical in bridging divergent positions",
        "Compromise on funding and enforcement allowed all parties to save face",
        "The framework balances national sovereignty with regional cooperation",
      ],
      lessons: [
        "ASEAN's consensus model rewards patience and flexibility",
        "Finding common ground on process (peer review) can unlock agreement on substance",
        "Voluntary frameworks with review mechanisms can build trust over time",
      ],
    };
  }

  if (totalConsensus > 0) {
    return {
      type: "partial",
      title: "Partial Agreement Reached",
      description: "ASEAN members agreed on principles but could not resolve key disagreements on funding and enforcement.",
      factors: [
        "Fundamental differences on mandatory vs voluntary approaches persist",
        "Singapore's resistance to binding commitments limited the framework's scope",
        "Indonesia's frustration with weak outcomes may affect future cooperation",
      ],
      lessons: [
        "ASEAN's consensus model can produce lowest-common-denominator outcomes",
        "Economic size differences create inherent tensions in burden-sharing",
        "Incremental progress may be more realistic than comprehensive frameworks",
      ],
    };
  }

  return {
    type: "deadlock",
    title: "Negotiations Deadlocked",
    description: "ASEAN members failed to reach agreement. The framework is shelved pending future discussions.",
    factors: [
      "Irreconcilable differences on binding vs voluntary approaches",
      "Domestic political pressures prevented compromise",
      "Trust deficit between member states undermined negotiations",
    ],
    lessons: [
      "ASEAN's consensus model means any member can block agreement",
      "Youth employment is a politically sensitive issue with domestic implications",
      "Without strong leadership, negotiations can stall on fundamental principles",
    ],
  };
}
