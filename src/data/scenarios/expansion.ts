export interface ExpansionStep {
  country: string;
  countryCode: string;
  flag: string;
  newConsiderations: string[];
  regulatoryDifferences: string[];
  cumulativeComplexity: number;
}

export const expansionSteps: ExpansionStep[] = [
  {
    country: "Thailand",
    countryCode: "TH",
    flag: "🇹🇭",
    newConsiderations: [
      "Foreign Business Act restrictions on ownership",
      "PDPA data protection compliance",
      "BOI promotion available for tech startups",
      "Thai-language requirements for some filings",
    ],
    regulatoryDifferences: [
      "Foreign ownership restricted in certain sectors",
      "PDPA requires consent for data processing",
      "Social security contributions mandatory",
      "Minimum wage varies by province",
    ],
    cumulativeComplexity: 30,
  },
  {
    country: "Singapore",
    countryCode: "SG",
    flag: "🇸🇬",
    newConsiderations: [
      "No foreign ownership restrictions in most sectors",
      "One-person company allowed",
      "Strict PDPA with high penalties",
      "Progressive wage model for certain sectors",
    ],
    regulatoryDifferences: [
      "PDPA penalties up to S$1M or 10% of turnover",
      "CPF contributions mandatory for employees",
      "No minimum wage (progressive wage model instead)",
      "World's fastest company registration (1 day)",
    ],
    cumulativeComplexity: 45,
  },
  {
    country: "Malaysia",
    countryCode: "MY",
    flag: "🇲🇾",
    newConsiderations: [
      "Mixed legal system (common law + civil law + Sharia)",
      "PDPA 2010 under review for modernization",
      "SSM company registration required",
      "Foreign worker levies apply",
    ],
    regulatoryDifferences: [
      "PDPA lacks mandatory breach notification",
      "Employment Act covers most workers",
      "Minimum wage applies",
      "Digital economy regulations evolving",
    ],
    cumulativeComplexity: 60,
  },
  {
    country: "Indonesia",
    countryCode: "ID",
    flag: "🇮🇩",
    newConsiderations: [
      "Omnibus Law reformed business regulations",
      "UU PDP (new data protection) with 2-year transition",
      "Positive investment list defines restricted sectors",
      "Data localization requirements may apply",
    ],
    regulatoryDifferences: [
      "Data localization for certain sectors",
      "UU PDP replaces previous patchwork of regulations",
      "Omnibus Law simplified but still complex",
      "Largest market but highest regulatory burden",
    ],
    cumulativeComplexity: 80,
  },
  {
    country: "Philippines",
    countryCode: "PH",
    flag: "🇵🇭",
    newConsiderations: [
      "Civil law system with Spanish/American influence",
      "Data Privacy Act with active NPC enforcement",
      "Foreign ownership restrictions in certain sectors",
      "Strong labor union tradition",
    ],
    regulatoryDifferences: [
      "NPC actively enforces Data Privacy Act",
      "Labor Code provides comprehensive worker protections",
      "13th month pay mandatory",
      "K-12 education system affects workforce skills",
    ],
    cumulativeComplexity: 90,
  },
  {
    country: "Vietnam",
    countryCode: "VN",
    flag: "🇻🇳",
    newConsiderations: [
      "Socialist legal tradition with modernizing commercial law",
      "Cybersecurity Law requires data localization",
      "PDPD 2023 provides comprehensive data protection",
      "Growing manufacturing and tech sectors",
    ],
    regulatoryDifferences: [
      "Data localization mandatory under Cybersecurity Law",
      "Labor Code 2019 modernized worker protections",
      "Foreign investment requires government approval",
      "Rapidly evolving regulatory environment",
    ],
    cumulativeComplexity: 100,
  },
];
