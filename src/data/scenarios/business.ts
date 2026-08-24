export interface ScenarioStep {
  id: number;
  title: string;
  description: string;
  choices: ScenarioChoice[];
}

export interface ScenarioChoice {
  id: string;
  label: string;
  description: string;
  impact: {
    legalComplexity: number;
    crossBorderFriction: number;
    youthAccessibility: number;
    regulatoryExposure: number;
  };
  countryEffects?: Record<string, { changed: boolean; field: string; detail: string }[]>;
  nextStepNote?: string;
}

export interface ScenarioResult {
  legalComplexity: number;
  crossBorderFriction: number;
  youthAccessibility: number;
  regulatoryExposure: number;
  summary: string;
  lessons: string[];
}

export interface BusinessScenario {
  id: string;
  country: string;
  countryCode: string;
  businessType: string;
  steps: ScenarioStep[];
  results: ScenarioResult;
}

export const businessSteps: ScenarioStep[] = [
  {
    id: 1,
    title: "Choose Ownership Structure",
    description: "How will you own this company? The structure affects liability, taxation, and your ability to raise funds.",
    choices: [
      {
        id: "sole-proprietor",
        label: "Sole Proprietorship",
        description: "Simplest structure. You own everything personally. But your personal assets are at risk if the business fails.",
        impact: { legalComplexity: 20, crossBorderFriction: 10, youthAccessibility: 90, regulatoryExposure: 15 },
        countryEffects: {
          TH: [{ changed: false, field: "Registration", detail: "Simplest form. Registered at district office." }],
          SG: [{ changed: false, field: "Registration", detail: "Registered via ACRA. Fast process." }],
          ID: [{ changed: false, field: "Registration", detail: "Registered at OSS (Online Single Submission)." }],
        },
      },
      {
        id: "llc",
        label: "Limited Liability Company",
        description: "Separates personal and business assets. More credibility with investors and partners.",
        impact: { legalComplexity: 50, crossBorderFriction: 30, youthAccessibility: 60, regulatoryExposure: 40 },
        countryEffects: {
          TH: [{ changed: true, field: "Foreign Ownership", detail: "Foreigners restricted under Foreign Business Act. May need BOI promotion." }],
          SG: [{ changed: false, field: "Registration", detail: "One-person company allowed. Quick setup." }],
          ID: [{ changed: true, field: "Ownership", detail: "Positive investment list applies. Some sectors restricted." }],
        },
      },
      {
        id: "joint-venture",
        label: "Joint Venture with Local Partner",
        description: "Partner with a local citizen. Helps navigate ownership restrictions but requires trust.",
        impact: { legalComplexity: 65, crossBorderFriction: 20, youthAccessibility: 45, regulatoryExposure: 50 },
        countryEffects: {
          TH: [{ changed: true, field: "Structure", detail: "Common workaround for foreign ownership restrictions." }],
          SG: [{ changed: false, field: "Structure", detail: "Not typically needed — foreign ownership widely permitted." }],
          ID: [{ changed: true, field: "Structure", detail: "Local partner needed for restricted sectors." }],
        },
      },
    ],
  },
  {
    id: 2,
    title: "Register Your Business",
    description: "Time to make it official. How long this takes and what it costs depends entirely on where you are.",
    choices: [
      {
        id: "standard",
        label: "Standard Registration",
        description: "Follow the normal process. Takes longer but ensures full compliance.",
        impact: { legalComplexity: 30, crossBorderFriction: 15, youthAccessibility: 70, regulatoryExposure: 20 },
        countryEffects: {
          TH: [{ changed: true, field: "Timeline", detail: "5-7 business days. Requires Thai address." }],
          SG: [{ changed: false, field: "Timeline", detail: "1 day online. World's fastest." }],
          ID: [{ changed: true, field: "Timeline", detail: "3-5 business days via OSS. Still developing." }],
        },
      },
      {
        id: "expedited",
        label: "Expedited / BOI Promotion",
        description: "Apply through investment promotion. Faster approval but requires meeting criteria.",
        impact: { legalComplexity: 55, crossBorderFriction: 10, youthAccessibility: 50, regulatoryExposure: 35 },
        countryEffects: {
          TH: [{ changed: true, field: "Benefits", detail: "BOI promotion can exempt foreign ownership restrictions. Tax holidays." }],
          SG: [{ changed: false, field: "Benefits", detail: "No BOI equivalent needed — already business-friendly." }],
          ID: [{ changed: true, field: "Benefits", detail: "OSS fast-track for priority sectors." }],
        },
      },
    ],
  },
  {
    id: 3,
    title: "Hire Your First Employee",
    description: "Your first hire is a big step. Employment law kicks in immediately.",
    choices: [
      {
        id: "full-time",
        label: "Full-Time Employee",
        description: "Standard employment. Full benefits, social security, and protections apply.",
        impact: { legalComplexity: 40, crossBorderFriction: 20, youthAccessibility: 55, regulatoryExposure: 45 },
        countryEffects: {
          TH: [{ changed: true, field: "Cost", detail: "Social security contributions mandatory. Severance fund." }],
          SG: [{ changed: true, field: "Cost", detail: "CPF contributions mandatory. Progressive wage may apply." }],
          ID: [{ changed: true, field: "Cost", detail: "BPJS health and employment contributions mandatory." }],
        },
      },
      {
        id: "contractor",
        label: "Freelance Contractor",
        description: "More flexible. But misclassification risks exist — authorities are cracking down.",
        impact: { legalComplexity: 35, crossBorderFriction: 15, youthAccessibility: 75, regulatoryExposure: 55 },
        countryEffects: {
          TH: [{ changed: true, field: "Risk", detail: "Labour inspectors can reclassify contractors as employees." }],
          SG: [{ changed: true, field: "Risk", detail: "MOM actively investigates sham contracting." }],
          ID: [{ changed: true, field: "Risk", detail: "Omnibus Law created new contract worker categories." }],
        },
      },
      {
        id: "outsourced",
        label: "Outsourced Team",
        description: "Hire through a third-party provider. Reduces direct liability but adds cost.",
        impact: { legalComplexity: 30, crossBorderFriction: 25, youthAccessibility: 60, regulatoryExposure: 25 },
        countryEffects: {},
      },
    ],
  },
  {
    id: 4,
    title: "Collect User Data",
    description: "Your app collects user data. Data protection law applies from day one — even before you launch.",
    choices: [
      {
        id: "minimal",
        label: "Minimal Data Collection",
        description: "Only collect what you absolutely need. Simplest compliance path.",
        impact: { legalComplexity: 25, crossBorderFriction: 15, youthAccessibility: 80, regulatoryExposure: 20 },
        countryEffects: {
          TH: [{ changed: true, field: "Compliance", detail: "PDPA requires consent even for minimal collection." }],
          SG: [{ changed: true, field: "Compliance", detail: "PDPA requires purpose limitation. Must justify each collection." }],
          ID: [{ changed: true, field: "Compliance", detail: "UU PDP requires lawful basis for processing." }],
        },
      },
      {
        id: "standard",
        label: "Standard Analytics + Marketing",
        description: "Collect analytics, email lists, usage data. Need privacy policy and consent mechanisms.",
        impact: { legalComplexity: 50, crossBorderFriction: 35, youthAccessibility: 55, regulatoryExposure: 50 },
        countryEffects: {
          TH: [{ changed: true, field: "Requirements", detail: "PDPA requires explicit consent. DPO may be needed." }],
          SG: [{ changed: true, field: "Requirements", detail: "PDPA requires Do Not Call registry compliance." }],
          ID: [{ changed: true, field: "Requirements", detail: "UU PDP requires data protection impact assessment." }],
        },
      },
      {
        id: "comprehensive",
        label: "Comprehensive Data Platform",
        description: "Full analytics, profiling, third-party sharing. Maximum compliance burden.",
        impact: { legalComplexity: 75, crossBorderFriction: 60, youthAccessibility: 30, regulatoryExposure: 75 },
        countryEffects: {
          TH: [{ changed: true, field: "Burden", detail: "PDPA cross-border transfer rules apply. Mandatory DPO." }],
          SG: [{ changed: true, field: "Burden", detail: "PDPA obligations multiply. Breach notification mandatory." }],
          ID: [{ changed: true, field: "Burden", detail: "UU PDP data localization may apply. Full DPO required." }],
        },
      },
    ],
  },
  {
    id: 5,
    title: "Expand to Another Country",
    description: "Time to go regional. But each new country means a new set of laws.",
    choices: [
      {
        id: "domestic-only",
        label: "Stay Domestic",
        description: "Focus on your home market. Simpler but limits growth potential.",
        impact: { legalComplexity: 10, crossBorderFriction: 0, youthAccessibility: 85, regulatoryExposure: 10 },
        countryEffects: {},
      },
      {
        id: "singapore",
        label: "Expand to Singapore",
        description: "Gateway to ASEAN. Business-friendly but expensive.",
        impact: { legalComplexity: 40, crossBorderFriction: 25, youthAccessibility: 50, regulatoryExposure: 35 },
        countryEffects: {
          SG: [
            { changed: true, field: "New Laws", detail: "Must comply with SG PDPA, Companies Act, Employment Act." },
            { changed: true, field: "Entity", detail: "May need to register a local subsidiary." },
          ],
        },
      },
      {
        id: "indonesia",
        label: "Expand to Indonesia",
        description: "Largest market in ASEAN. Complex regulations but massive opportunity.",
        impact: { legalComplexity: 70, crossBorderFriction: 55, youthAccessibility: 35, regulatoryExposure: 65 },
        countryEffects: {
          ID: [
            { changed: true, field: "New Laws", detail: "Must comply with UU PDP, Omnibus Law, sector regulations." },
            { changed: true, field: "Entity", detail: "PT PMA (foreign investment company) may be required." },
            { changed: true, field: "Data", detail: "Data localization requirements may apply." },
          ],
        },
      },
      {
        id: "multi",
        label: "Expand to 3+ Countries Simultaneously",
        description: "Go big. Maximum complexity but first-mover advantage.",
        impact: { legalComplexity: 85, crossBorderFriction: 80, youthAccessibility: 20, regulatoryExposure: 85 },
        countryEffects: {
          SG: [{ changed: true, field: "Multi-jurisdiction", detail: "Must comply with each country's laws independently." }],
          ID: [{ changed: true, field: "Multi-jurisdiction", detail: "Indonesia's data localization adds complexity." }],
          MY: [{ changed: true, field: "Multi-jurisdiction", detail: "Malaysia's PDPA modernization pending." }],
        },
      },
    ],
  },
  {
    id: 6,
    title: "Protect Your Intellectual Property",
    description: "Your product is your IP. Protecting it is critical — but IP law varies dramatically across ASEAN.",
    choices: [
      {
        id: "none",
        label: "No IP Protection",
        description: "Save money and time. But risk having your idea copied.",
        impact: { legalComplexity: 10, crossBorderFriction: 5, youthAccessibility: 95, regulatoryExposure: 10 },
        countryEffects: {},
      },
      {
        id: "trademark",
        label: "Trademark Only",
        description: "Protect your brand name and logo. Most affordable starting point.",
        impact: { legalComplexity: 30, crossBorderFriction: 25, youthAccessibility: 70, regulatoryExposure: 20 },
        countryEffects: {
          TH: [{ changed: true, field: "Process", detail: "DIP registration. 12-18 months." }],
          SG: [{ changed: false, field: "Process", detail: "IPOS registration. 6-12 months." }],
          ID: [{ changed: true, field: "Process", detail: "DGIP registration. 12-24 months." }],
        },
      },
      {
        id: "full-ip",
        label: "Full IP Portfolio",
        description: "Trademark + patent + copyright. Maximum protection but significant cost.",
        impact: { legalComplexity: 70, crossBorderFriction: 65, youthAccessibility: 30, regulatoryExposure: 55 },
        countryEffects: {
          TH: [{ changed: true, field: "Cost", detail: "Multiple filings across jurisdictions. $5K-20K+" }],
          SG: [{ changed: true, field: "Cost", detail: "Regional filing via IP Australia or direct. $3K-15K+" }],
          ID: [{ changed: true, field: "Cost", detail: "Separate filings required. No ASEAN-wide IP system." }],
        },
      },
    ],
  },
  {
    id: 7,
    title: "Handle a Business Dispute",
    description: "A partner breaches contract. How you resolve this depends on your agreement and local law.",
    choices: [
      {
        id: "negotiate",
        label: "Direct Negotiation",
        description: "Try to resolve it yourself. Cheapest and fastest if it works.",
        impact: { legalComplexity: 15, crossBorderFriction: 10, youthAccessibility: 90, regulatoryExposure: 10 },
        countryEffects: {},
      },
      {
        id: "mediation",
        label: "Mediation",
        description: "Bring in a neutral third party. More structured but still consensual.",
        impact: { legalComplexity: 30, crossBorderFriction: 20, youthAccessibility: 70, regulatoryExposure: 20 },
        countryEffects: {
          TH: [{ changed: true, field: "Forum", detail: "Thai Mediation Center. Court-annexed mediation available." }],
          SG: [{ changed: true, field: "Forum", detail: "SIMC (Singapore Mediation Centre). Highly developed." }],
          ID: [{ changed: true, field: "Forum", detail: "BANI Arbitration Centre. Growing mediation culture." }],
        },
      },
      {
        id: "arbitration",
        label: "International Arbitration",
        description: "Binding decision by neutral arbitrators. Enforceable across ASEAN via New York Convention.",
        impact: { legalComplexity: 60, crossBorderFriction: 40, youthAccessibility: 35, regulatoryExposure: 45 },
        countryEffects: {
          TH: [{ changed: true, field: "Forum", detail: "TAI (Thai Arbitration Institute). SIAC also popular." }],
          SG: [{ changed: true, field: "Forum", detail: "SIAC — leading international arbitration centre in Asia." }],
          ID: [{ changed: true, field: "Forum", detail: "BANI Arbitration Centre. JakARTA Convention Centre." }],
        },
      },
      {
        id: "litigation",
        label: "Court Litigation",
        description: "Take it to court. Last resort. Expensive, slow, and outcome uncertain.",
        impact: { legalComplexity: 80, crossBorderFriction: 70, youthAccessibility: 15, regulatoryExposure: 70 },
        countryEffects: {
          TH: [{ changed: true, field: "Timeline", detail: "Thai courts: 1-3 years for commercial disputes." }],
          SG: [{ changed: true, field: "Timeline", detail: "SG courts: 6-18 months. Efficient but expensive." }],
          ID: [{ changed: true, field: "Timeline", detail: "Indonesian courts: 2-5 years. Complex procedures." }],
        },
      },
    ],
  },
];

export function getScenarioForCountry(countryId: string): BusinessScenario {
  return {
    id: `business-${countryId}`,
    country: countryId,
    countryCode: countryId.toUpperCase().slice(0, 2),
    businessType: "Technology Startup",
    steps: businessSteps,
    results: {
      legalComplexity: 0,
      crossBorderFriction: 0,
      youthAccessibility: 0,
      regulatoryExposure: 0,
      summary: "",
      lessons: [],
    },
  };
}
