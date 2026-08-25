export interface JurisdictionalConflict {
  id: string;
  title: string;
  description: string;
  countries: string[];
  conflicts: ConflictDetail[];
}

export interface ConflictDetail {
  dimension: string;
  laws: Record<string, { law: string; provision: string; detail: string }>;
  analysis: string;
  whichApplies: string;
}

export const jurisdictionalConflicts: JurisdictionalConflict[] = [
  {
    id: "data-protection",
    title: "Data Protection: Which Law Governs Cross-Border Data?",
    description: "When a company operates in multiple ASEAN countries, which data protection law applies to user data?",
    countries: ["TH", "SG", "ID", "PH", "VN", "MY"],
    conflicts: [
      {
        dimension: "Consent Requirements",
        laws: {
          TH: { law: "PDPA B.E. 2562", provision: "Section 21", detail: "Explicit consent required for all processing. No broad legitimate interest exception." },
          SG: { law: "PDPA 2012", provision: "Section 13-17", detail: "Consent required but legitimate interest and business improvement exceptions exist." },
          ID: { law: "UU No. 27/2022", provision: "Article 21", detail: "Consent or legitimate interest. Broader exceptions than Thailand." },
        },
        analysis: "Thailand requires explicit consent for all data processing with no general legitimate interest exception. Singapore and Indonesia provide more flexibility. A company operating in all three must comply with the strictest standard (Thailand's) for Thai users.",
        whichApplies: "For Thai users: Thai PDPA applies regardless of where the company is based. For Singaporean users: Singapore PDPA applies. The law of the data subject's country generally governs.",
      },
      {
        dimension: "Data Localization",
        laws: {
          TH: { law: "PDPA B.E. 2562", provision: "Section 28-29", detail: "Cross-border transfer allowed if destination has adequate protection. No general localization requirement." },
          SG: { law: "PDPA 2012", provision: "Section 26", detail: "Cross-border transfer allowed with comparable protection. No localization requirement." },
          VN: { law: "Cybersecurity Law 2018", provision: "Article 26", detail: "Data localization required for certain categories. Cross-border transfers require security assessment." },
        },
        analysis: "Vietnam's Cybersecurity Law creates the most significant barrier. Companies must localize data for certain categories and undergo security assessments for cross-border transfers. Thailand and Singapore allow free cross-border flow with adequate protection.",
        whichApplies: "For Vietnamese users: Vietnamese localization requirements apply. Companies must store data locally or undergo security assessment for transfers.",
      },
      {
        dimension: "Breach Notification",
        laws: {
          TH: { law: "PDPA B.E. 2562", provision: "Section 37", detail: "72-hour notification to authority. Notification to data subjects if high risk." },
          SG: { law: "PDPA 2012", provision: "Section 26A", detail: "3 calendar days for significant breaches (500+ individuals or sensitive data)." },
          ID: { law: "UU No. 27/2022", provision: "Article 67", detail: "72-hour notification to authority and data subjects." },
        },
        analysis: "Singapore's 3-day notification is the shortest in ASEAN. Thailand and Indonesia allow 72 hours. A multi-country breach requires simultaneous notification to multiple authorities within different timeframes.",
        whichApplies: "Each country's authority must be notified separately. A breach affecting users in all three countries requires notification to Thailand's PDPC, Singapore's PDPC, and Indonesia's authority within the shortest applicable timeframe (3 days for Singapore).",
      },
    ],
  },
  {
    id: "foreign-ownership",
    title: "Foreign Ownership: Where Can You Own a Business?",
    description: "Foreign ownership restrictions vary dramatically across ASEAN. What works in one country may be illegal in another.",
    countries: ["TH", "SG", "ID", "PH", "VN", "MY"],
    conflicts: [
      {
        dimension: "Ownership Cap",
        laws: {
          TH: { law: "Foreign Business Act B.E. 2542", provision: "Section 4-6", detail: "49% foreign ownership cap in most sectors. BOI promotion can override." },
          SG: { law: "Companies Act (Cap. 50)", provision: "Section 18", detail: "No foreign ownership restrictions for most sectors. 100% foreign ownership permitted." },
          ID: { law: "Omnibus Law No. 11/2020", provision: "Article 10", detail: "Positive Investment List defines restricted sectors. Some allow 100%, others cap at 49% or less." },
        },
        analysis: "Singapore is the most open. Thailand's 49% cap is a significant barrier that requires creative structuring. Indonesia's Positive Investment List is sector-specific, requiring case-by-case analysis.",
        whichApplies: "Each country's domestic law governs. There is no ASEAN-wide foreign ownership framework. A company must comply with each country's restrictions independently.",
      },
      {
        dimension: "Minimum Capital",
        laws: {
          TH: { law: "Foreign Business Act", provision: "Section 14", detail: "THB 2 million minimum for foreign business. BOI companies may have different thresholds." },
          SG: { law: "Companies Act", provision: "Section 18", detail: "No minimum capital for private companies." },
          ID: { law: "GR No. 24/2018", provision: "Article 7", detail: "IDR 10 billion (≈USD 650,000) for PT PMA. IDR 2.5 billion for domestic PT." },
        },
        analysis: "Singapore has no minimum capital, making it the easiest entry point. Indonesia's IDR 10 billion requirement for foreign companies is the highest in ASEAN and a significant barrier for young entrepreneurs.",
        whichApplies: "Capital requirements are jurisdiction-specific. A company expanding from Singapore to Indonesia must meet Indonesia's higher capital requirements for the Indonesian entity.",
      },
    ],
  },
  {
    id: "employment-law",
    title: "Employment Law: Worker Protections Across Borders",
    description: "Hiring employees in different countries triggers different obligations. What's standard in one country may be illegal in another.",
    countries: ["TH", "SG", "ID", "PH", "VN", "MY"],
    conflicts: [
      {
        dimension: "Severance Pay",
        laws: {
          TH: { law: "Labour Protection Act", provision: "Section 118", detail: "40 days per year of service for termination without cause. Caps at 400 days." },
          SG: { law: "Employment Act", provision: "Section 10", detail: "No statutory severance for most workers. Retrenchment benefits governed by contract." },
          ID: { law: "Omnibus Law", provision: "Article 81(32)", detail: "1-9 months' wages depending on tenure and reason. Most generous in ASEAN." },
        },
        analysis: "Indonesia's severance obligations are the highest in ASEAN, making termination extremely expensive. Singapore has minimal statutory severance, giving employers more flexibility. Thailand falls in between.",
        whichApplies: "Each country's employment law applies to employees in that country. A multi-country employer must comply with each jurisdiction independently.",
      },
      {
        dimension: "Working Hours",
        laws: {
          TH: { law: "Labour Protection Act", provision: "Section 54", detail: "Maximum 8 hours/day, 40 hours/week. Overtime at 1.5x." },
          SG: { law: "Employment Act", provision: "Section 38", detail: "Maximum 44 hours/week (or 88 hours per 2-week cycle)." },
          ID: { law: "Omnibus Law", provision: "Article 81(18)", detail: "Maximum 8 hours/day, 40 hours/week. 7-hour day for 6-day weeks." },
        },
        analysis: "Working hour limits are broadly similar across ASEAN but overtime calculations differ significantly. Singapore allows the longest standard work week at 44 hours.",
        whichApplies: "Local law applies to local employees. Remote workers may create jurisdictional ambiguity.",
      },
    ],
  },
];

export function getConflictsByCountry(countryCode: string): JurisdictionalConflict[] {
  return jurisdictionalConflicts.filter((c) => c.countries.includes(countryCode));
}
