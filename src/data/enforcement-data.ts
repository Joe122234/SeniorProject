export interface EnforcementData {
  lawId: string;
  country: string;
  countryCode: string;
  lawName: string;
  enforcementBody: string;
  penalties: Penalty[];
  enforcementMechanism: string;
  recentActions: string[];
}

export interface Penalty {
  type: "administrative" | "criminal" | "civil" | "regulatory";
  description: string;
  amount?: string;
  imprisonment?: string;
}

export const enforcementData: EnforcementData[] = [
  {
    lawId: "th-pdpa",
    country: "Thailand",
    countryCode: "TH",
    lawName: "Personal Data Protection Act B.E. 2562",
    enforcementBody: "Personal Data Protection Committee (PDPC)",
    penalties: [
      { type: "administrative", description: "Administrative fines for non-compliance", amount: "Up to THB 5 million" },
      { type: "criminal", description: "Imprisonment for unauthorized disclosure", imprisonment: "Up to 1 year", amount: "Fine up to THB 1 million" },
      { type: "civil", description: "Private right of action for damages", amount: "Actual damages + punitive damages up to 2x" },
    ],
    enforcementMechanism: "PDPC investigates complaints and conducts audits. Can order data processing suspension, deletion, or correction. Criminal referrals to police for serious violations.",
    recentActions: ["PDPC investigation into unauthorized data sharing (2023)", "Warning notices to 50+ organizations for missing DPO appointments (2023)"],
  },
  {
    lawId: "sg-pdpa",
    country: "Singapore",
    countryCode: "SG",
    lawName: "Personal Data Protection Act 2012",
    enforcementBody: "Personal Data Protection Commission (PDPC)",
    penalties: [
      { type: "administrative", description: "Financial penalties for breach", amount: "Up to SGD 1 million or 10% of annual turnover" },
      { type: "criminal", description: "Criminal penalties for unauthorized disclosure", imprisonment: "Up to 3 years", amount: "Fine up to SGD 10,000" },
      { type: "regulatory", description: "Direction to stop collecting/using data", amount: "Compliance direction" },
    ],
    enforcementMechanism: "PDPC conducts investigations, audits, and assessments. Can issue compliance directions, penalties, and public warnings. Refers serious cases to police.",
    recentActions: ["SGD 1 million fine against Real Estate Developer (2023)", "Public advisory on AI and data protection (2024)", "Enforcement against unauthorized telemarketing (2023)"],
  },
  {
    lawId: "id-pdp",
    country: "Indonesia",
    countryCode: "ID",
    lawName: "Personal Data Protection Law (UU No. 27/2022)",
    enforcementBody: "Ministry of Communication and Information Technology (Kominfo)",
    penalties: [
      { type: "administrative", description: "Administrative fines", amount: "Up to 2% of annual revenue" },
      { type: "criminal", description: "Criminal penalties for unauthorized processing", imprisonment: "Up to 5 years" },
      { type: "civil", description: "Compensation to data subjects", amount: "Material and immaterial damages" },
    ],
    enforcementMechanism: "Kominfo oversees enforcement during transition period. Dedicated supervisory body to be established. Inter-ministerial coordination for cross-sector enforcement.",
    recentActions: ["Kominfo blocking unregistered electronic systems (2022)", "Draft implementing regulations under consultation (2024)", "First enforcement actions expected post-transition period (October 2024)"],
  },
  {
    lawId: "th-labour",
    country: "Thailand",
    countryCode: "TH",
    lawName: "Labour Protection Act B.E. 2541",
    enforcementBody: "Department of Labour Protection and Welfare",
    penalties: [
      { type: "administrative", description: "Fines for labour violations", amount: "THB 50,000-200,000 per violation" },
      { type: "criminal", description: "Imprisonment for serious violations", imprisonment: "Up to 6 months" },
      { type: "civil", description: "Back pay and damages to workers", amount: "Full back pay + damages" },
    ],
    enforcementMechanism: "Labour inspectors conduct workplace inspections. Workers can file complaints. Labour courts handle disputes with expedited procedures.",
    recentActions: ["Increased inspections in construction and manufacturing (2023)", "Minimum wage increase enforcement (2024)", "Gig worker protections under discussion (2024)"],
  },
  {
    lawId: "sg-employment",
    country: "Singapore",
    countryCode: "SG",
    lawName: "Employment Act",
    enforcementBody: "Ministry of Manpower (MOM)",
    penalties: [
      { type: "administrative", description: "Fines for employment violations", amount: "Up to SGD 5,000 per charge" },
      { type: "criminal", description: "Imprisonment for serious violations", imprisonment: "Up to 6 months", amount: "Fine up to SGD 5,000" },
      { type: "regulatory", description: "Work pass revocation for employers", amount: "Debarment from hiring foreigners" },
    ],
    enforcementMechanism: "MOM conducts inspections and investigates complaints. Can levy fines, revoke work passes, and refer for prosecution. Strong enforcement for foreign worker violations.",
    recentActions: ["Increased enforcement against salary violations (2023)", "Progressive Wage Model expansion (2024)", "Platform worker protections introduced (2024)"],
  },
  {
    lawId: "id-omnibus",
    country: "Indonesia",
    countryCode: "ID",
    lawName: "Omnibus Law on Job Creation",
    enforcementBody: "Ministry of Manpower",
    penalties: [
      { type: "administrative", description: "Fines for labour violations", amount: "IDR 100 million-2 billion" },
      { type: "criminal", description: "Imprisonment for serious violations", imprisonment: "Up to 4 years" },
      { type: "regulatory", description: "Business licensing revocation", amount: "Revocation of operational permits" },
    ],
    enforcementMechanism: "Manpower inspections, worker complaints, and employer self-reporting. Provincial and national level enforcement. Constitutional Court challenges to Omnibus Law ongoing.",
    recentActions: ["Constitutional Court ruling on Omnibus Law provisions (2022)", "Minimum wage increases across provinces (2024)", "Enforcement against outsourcing violations (2023)"],
  },
  {
    lawId: "ph-data-privacy",
    country: "Philippines",
    countryCode: "PH",
    lawName: "Data Privacy Act of 2012",
    enforcementBody: "National Privacy Commission (NPC)",
    penalties: [
      { type: "administrative", description: "Administrative fines and penalties", amount: "PHP 500,000-5 million" },
      { type: "criminal", description: "Imprisonment for violations", imprisonment: "1-6 years" },
      { type: "civil", description: "Compensation and damages", amount: "Actual, moral, and exemplary damages" },
    ],
    enforcementMechanism: "NPC investigates breaches, conducts motu proprio investigations. Can issue compliance orders, impose fines, and refer for criminal prosecution. Active enforcement track record.",
    recentActions: ["NPC investigation into major data breach (2023)", "Advisory on AI and data privacy (2024)", "Fine against unauthorized data processing (2023)"],
  },
];

export function getEnforcementByCountry(countryCode: string): EnforcementData[] {
  return enforcementData.filter((e) => e.countryCode === countryCode);
}
