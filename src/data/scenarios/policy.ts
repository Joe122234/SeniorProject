export interface PolicyProblem {
  id: string;
  title: string;
  description: string;
  affectedCountries: string[];
}

export interface PolicyIntervention {
  id: string;
  title: string;
  description: string;
  type: "regulatory" | "financial" | "institutional" | "voluntary";
}

export interface PolicyAnalysis {
  advantages: string[];
  tradeoffs: string[];
  politicalBarriers: string[];
  legalBarriers: string[];
  businessImplications: string[];
  youthImpact: string[];
  implementationCost: "low" | "medium" | "high";
  feasibilityScore: number;
}

export const policyProblems: PolicyProblem[] = [
  {
    id: "youth-unemployment",
    title: "Youth Unemployment",
    description: "High rates of youth unemployment and underemployment across ASEAN, particularly in Indonesia, Philippines, and Cambodia.",
    affectedCountries: ["ID", "PH", "KH", "VN", "TH"],
  },
  {
    id: "digital-divide",
    title: "Digital Divide",
    description: "Unequal access to digital technology and internet between urban and rural youth across ASEAN.",
    affectedCountries: ["ID", "PH", "KH", "LA", "MM"],
  },
  {
    id: "data-protection",
    title: "Data Protection Gaps",
    description: "Inconsistent data protection laws across ASEAN create compliance challenges for cross-border businesses and weak protections for youth.",
    affectedCountries: ["TH", "SG", "MY", "ID", "PH", "VN"],
  },
  {
    id: "youth-participation",
    title: "Low Youth Political Participation",
    description: "Young people are underrepresented in formal political processes and policy-making across most ASEAN countries.",
    affectedCountries: ["TH", "ID", "VN", "KH", "MM", "LA"],
  },
  {
    id: "cross-border-business",
    title: "Cross-Border Business Barriers",
    description: "Complex and inconsistent business registration, licensing, and regulatory requirements inhibit young entrepreneurs from expanding regionally.",
    affectedCountries: ["TH", "SG", "MY", "ID", "PH", "VN"],
  },
];

export const policyInterventions: PolicyIntervention[] = [
  {
    id: "regional-skills-cert",
    title: "Regional Skills Certification",
    description: "Create an ASEAN-wide skills certification system that is recognized across all member states.",
    type: "institutional",
  },
  {
    id: "youth-entrepreneurship-fund",
    title: "ASEAN Youth Entrepreneurship Fund",
    description: "Establish a regional fund providing grants and low-interest loans to young entrepreneurs across ASEAN.",
    type: "financial",
  },
  {
    id: "digital-literacy-programme",
    title: "Digital Literacy Programme",
    description: "Standardized digital literacy curriculum deployed through schools and community centres across ASEAN.",
    type: "institutional",
  },
  {
    id: "youth-parliament-seats",
    title: "Reserved Youth Parliamentary Seats",
    description: "Mandate that a percentage of parliamentary seats be reserved for candidates under 30.",
    type: "regulatory",
  },
  {
    id: "asean-data-standards",
    title: "ASEAN Data Protection Standards",
    description: "Harmonize data protection laws across ASEAN to create a unified framework for cross-border data flows.",
    type: "regulatory",
  },
  {
    id: "youth-policy-councils",
    title: "Youth Policy Councils",
    description: "Establish mandatory youth advisory councils at national and ASEAN level to consult on policy decisions affecting young people.",
    type: "institutional",
  },
];

export function getPolicyAnalysis(
  problemId: string,
  interventionId: string,
  countryIds: string[]
): PolicyAnalysis {
  const base: PolicyAnalysis = {
    advantages: [
      "Addresses a documented regional challenge",
      "Aligns with ASEAN's stated commitment to youth development",
      "Builds on existing regional cooperation frameworks",
    ],
    tradeoffs: [
      "Implementation costs must be shared across member states",
      "National sovereignty considerations may limit enforcement",
      "One-size-fits-all approach may not suit all ASEAN economies",
    ],
    politicalBarriers: [
      "Consensus required among 10 member states with different priorities",
      "Domestic political cycles may delay ratification",
      "National governments may resist perceived encroachment on sovereignty",
    ],
    legalBarriers: [
      "Existing national laws may conflict with regional standards",
      "Implementation requires domestic legislation in each country",
      "Enforcement mechanisms are limited in ASEAN's consensus model",
    ],
    businessImplications: [
      "Compliance costs for businesses operating across borders",
      "Potential for reduced regulatory friction if harmonized",
      "SMEs may need support to adapt to new requirements",
    ],
    youthImpact: [
      "Direct benefit to young workers and entrepreneurs",
      "Improved access to regional opportunities",
      "May reduce incentive for brain drain",
    ],
    implementationCost: "medium",
    feasibilityScore: 55,
  };

  if (interventionId === "regional-skills-cert") {
    base.advantages.push("Portable credentials increase labor mobility");
    base.tradeoffs.push("Quality assurance across different education systems is complex");
    base.feasibilityScore = 65;
  }

  if (interventionId === "youth-entrepreneurship-fund") {
    base.advantages.push("Direct financial support addresses the top barrier for young founders");
    base.tradeoffs.push("Fund management and disbursement across 10 countries is logistically complex");
    base.politicalBarriers.push("Funding allocation disputes between member states");
    base.feasibilityScore = 45;
  }

  if (interventionId === "digital-literacy-programme") {
    base.advantages.push("Builds foundational skills for the digital economy");
    base.tradeoffs.push("Requires coordination with national education ministries");
    base.feasibilityScore = 70;
  }

  if (interventionId === "youth-parliament-seats") {
    base.politicalBarriers.push("Significant constitutional changes required in most countries");
    base.politicalBarriers.push("Incumbent politicians may resist quotas");
    base.legalBarriers.push("Constitutional amendments needed in most ASEAN states");
    base.feasibilityScore = 25;
  }

  if (interventionId === "asean-data-standards") {
    base.advantages.push("Reduces compliance burden for cross-border businesses");
    base.legalBarriers.push("Most ASEAN countries have very different data protection maturity levels");
    base.feasibilityScore = 40;
  }

  if (interventionId === "youth-policy-councils") {
    base.advantages.push("Institutionalizes youth voice in policy-making");
    base.tradeoffs.push("Advisory councils may lack real influence");
    base.feasibilityScore = 60;
  }

  if (problemId === "youth-unemployment") {
    base.youthImpact.push("Directly addresses joblessness among 15-24 age group");
    base.businessImplications.push("Larger skilled workforce available for employers");
  }

  if (problemId === "digital-divide") {
    base.youthImpact.push("Rural youth gain access to digital tools and opportunities");
    base.advantages.push("Aligns with ASEAN's digital transformation agenda");
  }

  if (problemId === "cross-border-business") {
    base.advantages.push("Could reduce business registration time from months to weeks");
    base.businessImplications.push("Significant reduction in compliance costs for SMEs");
  }

  return base;
}
