import { ResearchFinding } from "@/types/research";

export const researchFindings: ResearchFinding[] = [
  {
    id: "demo-1",
    title: "Youth Employment Barriers in Thailand",
    category: "employment",
    country: "Thailand",
    finding: "68% of Thai youth surveyed reported difficulty finding employment matching their qualifications within 6 months of graduation.",
    evidence: "Based on DEMO survey of 500 Thai youth aged 18-24. Not actual research data.",
    source: "DEMO: ASEAN Youth Employment Survey 2024",
    confidence: "medium",
    isDemo: true,
  },
  {
    id: "demo-2",
    title: "Singapore Youth Digital Participation",
    category: "digital",
    country: "Singapore",
    finding: "Singapore shows highest digital participation rate among ASEAN youth at 95%, with near-universal smartphone access.",
    evidence: "Based on DEMO data. Not actual research findings.",
    source: "DEMO: ASEAN Digital Economy Report 2024",
    confidence: "high",
    isDemo: true,
  },
  {
    id: "demo-3",
    title: "Data Protection Awareness Gap",
    category: "privacy",
    country: "Regional",
    finding: "Only 23% of ASEAN youth surveyed could correctly identify their data protection rights under national law.",
    evidence: "Based on DEMO survey of 2,000 respondents across 6 countries. Not actual research data.",
    source: "DEMO: ASEAN Youth Data Literacy Study 2024",
    confidence: "medium",
    isDemo: true,
  },
  {
    id: "demo-4",
    title: "Youth Entrepreneurship Barriers",
    category: "entrepreneurship",
    country: "Indonesia",
    finding: "Access to capital (72%) and regulatory complexity (58%) are the top barriers reported by young Indonesian entrepreneurs.",
    evidence: "Based on DEMO survey. Not actual research data.",
    source: "DEMO: Indonesia Youth Startup Ecosystem Report 2024",
    confidence: "medium",
    isDemo: true,
  },
  {
    id: "demo-5",
    title: "Cross-Border Business Complexity",
    category: "business",
    country: "Regional",
    finding: "Average time to register a business varies from 1 day (Singapore) to 47 days (Indonesia) across ASEAN.",
    evidence: "Based on publicly available data, interpreted for demo purposes.",
    source: "DEMO: ASEAN Business Environment Comparison",
    confidence: "high",
    isDemo: true,
  },
  {
    id: "demo-6",
    title: "Youth Political Participation Index",
    category: "governance",
    country: "Regional",
    finding: "Singapore scores highest (74) and Myanmar lowest (25) on the ASEAN Youth Political Participation Index.",
    evidence: "Based on DEMO index methodology. Not actual research findings.",
    source: "DEMO: ASEAN Youth Participation Index 2024",
    confidence: "low",
    isDemo: true,
  },
];

export function getResearchByCountry(country: string): ResearchFinding[] {
  if (country === "Regional") return researchFindings.filter((r) => r.country === "Regional");
  return researchFindings.filter((r) => r.country === country);
}

export function getResearchByCategory(category: string): ResearchFinding[] {
  return researchFindings.filter((r) => r.category === category);
}
