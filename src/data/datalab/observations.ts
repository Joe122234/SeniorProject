import { Observation } from "@/types/datalab";

// DEMONSTRATION DATA — NOT AN ACTUAL RESEARCH FINDING
// All values below are plausible but entirely fictional.
// This dataset exists to demonstrate platform functionality.
// ~15-20% of observations are intentionally missing to simulate real-world data gaps.

const COUNTRIES = ["TH", "SG", "MY", "ID", "PH", "VN", "KH", "LA", "MM", "BN"];
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];

// Indicator baseline values by country (2022 reference year)
const baselines: Record<string, Record<string, number>> = {
  youth_unemployment: {
    TH: 4.2, SG: 7.1, MY: 10.8, ID: 13.5, PH: 11.2, VN: 7.3, KH: 1.8, LA: 1.2, MM: 1.5, BN: 21.4,
  },
  entrepreneurship_confidence: {
    TH: 58, SG: 72, MY: 55, ID: 61, PH: 64, VN: 67, KH: 48, LA: 39, MM: 42, BN: 45,
  },
  legal_literacy: {
    TH: 52, SG: 74, MY: 56, ID: 44, PH: 51, VN: 46, KH: 32, LA: 28, MM: 30, BN: 58,
  },
  political_awareness: {
    TH: 56, SG: 68, MY: 59, ID: 54, PH: 63, VN: 50, KH: 38, LA: 31, MM: 35, BN: 42,
  },
  political_participation: {
    TH: 42, SG: 48, MY: 51, ID: 56, PH: 58, VN: 35, KH: 28, LA: 22, MM: 25, BN: 30,
  },
  economic_opportunity: {
    TH: 62, SG: 78, MY: 60, ID: 55, PH: 53, VN: 64, KH: 45, LA: 38, MM: 36, BN: 68,
  },
  digital_rights_awareness: {
    TH: 48, SG: 71, MY: 52, ID: 40, PH: 46, VN: 42, KH: 28, LA: 24, MM: 26, BN: 55,
  },
  legal_accessibility: {
    TH: 50, SG: 76, MY: 54, ID: 42, PH: 48, VN: 44, KH: 30, LA: 26, MM: 28, BN: 60,
  },
  asean_awareness: {
    TH: 55, SG: 65, MY: 58, ID: 50, PH: 52, VN: 48, KH: 35, LA: 30, MM: 33, BN: 40,
  },
  business_readiness: {
    TH: 54, SG: 75, MY: 57, ID: 48, PH: 50, VN: 52, KH: 36, LA: 30, MM: 32, BN: 56,
  },
  confidence_legal_info: {
    TH: 46, SG: 70, MY: 50, ID: 38, PH: 44, VN: 40, KH: 26, LA: 22, MM: 24, BN: 52,
  },
  perceived_political_influence: {
    TH: 38, SG: 45, MY: 44, ID: 48, PH: 50, VN: 32, KH: 25, LA: 20, MM: 22, BN: 28,
  },
};

// Year-over-year change rates
const trends: Record<string, Record<string, number>> = {
  youth_unemployment: {
    TH: -0.15, SG: 0.1, MY: 0.2, ID: 0.3, PH: -0.1, VN: -0.2, KH: 0.05, LA: 0.02, MM: 0.1, BN: 0.4,
  },
  entrepreneurship_confidence: {
    TH: 1.5, SG: 0.8, MY: 1.2, ID: 1.8, PH: 1.6, VN: 2.0, KH: 1.0, LA: 0.6, MM: 0.8, BN: 0.5,
  },
  legal_literacy: {
    TH: 1.2, SG: 0.6, MY: 1.0, ID: 1.5, PH: 1.3, VN: 1.4, KH: 0.8, LA: 0.5, MM: 0.6, BN: 0.4,
  },
  political_awareness: {
    TH: 0.8, SG: 0.4, MY: 0.6, ID: 0.9, PH: 0.7, VN: 0.5, KH: 0.4, LA: 0.3, MM: 0.3, BN: 0.2,
  },
  political_participation: {
    TH: 0.5, SG: 0.3, MY: 0.7, ID: 0.8, PH: 0.6, VN: 0.3, KH: 0.3, LA: 0.2, MM: 0.2, BN: 0.1,
  },
  economic_opportunity: {
    TH: 1.0, SG: 0.5, MY: 0.8, ID: 1.2, PH: 1.1, VN: 1.5, KH: 0.9, LA: 0.7, MM: 0.6, BN: 0.3,
  },
  digital_rights_awareness: {
    TH: 1.8, SG: 0.7, MY: 1.5, ID: 2.0, PH: 1.7, VN: 1.6, KH: 1.2, LA: 0.8, MM: 0.9, BN: 0.5,
  },
  legal_accessibility: {
    TH: 1.0, SG: 0.5, MY: 0.8, ID: 1.2, PH: 1.0, VN: 1.1, KH: 0.7, LA: 0.4, MM: 0.5, BN: 0.3,
  },
  asean_awareness: {
    TH: 0.6, SG: 0.3, MY: 0.5, ID: 0.7, PH: 0.6, VN: 0.5, KH: 0.4, LA: 0.3, MM: 0.3, BN: 0.2,
  },
  business_readiness: {
    TH: 1.3, SG: 0.6, MY: 1.0, ID: 1.4, PH: 1.2, VN: 1.5, KH: 0.9, LA: 0.5, MM: 0.6, BN: 0.3,
  },
  confidence_legal_info: {
    TH: 1.4, SG: 0.5, MY: 1.1, ID: 1.6, PH: 1.3, VN: 1.2, KH: 0.8, LA: 0.4, MM: 0.5, BN: 0.3,
  },
  perceived_political_influence: {
    TH: 0.4, SG: 0.2, MY: 0.5, ID: 0.6, PH: 0.5, VN: 0.3, KH: 0.2, LA: 0.1, MM: 0.2, BN: 0.1,
  },
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

// Deterministic missing data check — simulates real-world data collection gaps
// CLMM/CL weights: fewer resources, less survey coverage
// Newer indicators: started later, incomplete early years
function isMissing(indicatorId: string, countryId: string, year: number): boolean {
  // CLMM countries missing newer digital/business indicators in early years
  if (["KH", "LA", "MM", "BN"].includes(countryId)) {
    if (["digital_rights_awareness", "business_readiness", "confidence_legal_info"].includes(indicatorId) && year <= 2022) return true;
    if (indicatorId === "asean_awareness" && countryId === "BN" && year <= 2023) return true;
  }
  // PH/ID missing political participation in early years
  if (["PH", "ID"].includes(countryId) && indicatorId === "political_participation" && year <= 2021) return true;
  // LA missing economic opportunity data in early years
  if (countryId === "LA" && indicatorId === "economic_opportunity" && year <= 2021) return true;
  // MM missing legal accessibility early on
  if (countryId === "MM" && indicatorId === "legal_accessibility" && year <= 2021) return true;
  // SG missing perceived political influence early
  if (countryId === "SG" && indicatorId === "perceived_political_influence" && year <= 2020) return true;
  // KH missing business readiness early
  if (countryId === "KH" && indicatorId === "business_readiness" && year <= 2021) return true;
  return false;
}

function generateObservations(): Observation[] {
  const observations: Observation[] = [];
  let idCounter = 0;

  for (const indicatorId of Object.keys(baselines)) {
    for (const countryId of COUNTRIES) {
      const baseline = baselines[indicatorId][countryId];
      const trend = trends[indicatorId][countryId];
      const isOriginalResearch = [
        "entrepreneurship_confidence", "legal_literacy", "political_awareness",
        "political_participation", "economic_opportunity", "digital_rights_awareness",
        "legal_accessibility", "asean_awareness", "business_readiness",
        "confidence_legal_info", "perceived_political_influence",
      ].includes(indicatorId);

      for (const year of YEARS) {
        // Some indicators only start from 2022
        if (["entrepreneurship_confidence", "legal_literacy", "digital_rights_awareness",
             "legal_accessibility", "business_readiness", "confidence_legal_info"].includes(indicatorId) && year < 2022) {
          continue;
        }

        // Simulate missing data (~15-20% of observations)
        if (isMissing(indicatorId, countryId, year)) {
          continue;
        }

        const yearsFromBaseline = year - 2022;
        const noise = (Math.sin(idCounter * 7.3 + year * 13.1) * 0.5 + 0.5) * 2 - 1;
        const value = clamp(
          baseline + trend * yearsFromBaseline + noise * 1.5,
          indicatorId === "youth_unemployment" ? 0.5 : 15,
          indicatorId === "youth_unemployment" ? 35 : 95
        );

        observations.push({
          id: `obs_${idCounter++}`,
          countryId,
          indicatorId,
          year,
          value: Math.round(value * 10) / 10,
          sourceId: isOriginalResearch ? "demo_asean_youth_survey" : "demo_world_bank",
          datasetId: "demo_youth_dataset",
          verified: false,
        });
      }
    }
  }

  return observations;
}

export const observations: Observation[] = generateObservations();

export function getObservations(params: {
  indicatorId?: string;
  countryId?: string;
  year?: number;
  sourceTypes?: string[];
}): Observation[] {
  return observations.filter((o) => {
    if (params.indicatorId && o.indicatorId !== params.indicatorId) return false;
    if (params.countryId && o.countryId !== params.countryId) return false;
    if (params.year && o.year !== params.year) return false;
    if (params.sourceTypes && params.sourceTypes.length > 0) {
      if (!params.sourceTypes.includes(o.sourceId === "demo_asean_youth_survey" ? "original_research" : "external")) return false;
    }
    return true;
  });
}

export function getValue(countryId: string, indicatorId: string, year: number): number | null {
  const obs = observations.find(
    (o) => o.countryId === countryId && o.indicatorId === indicatorId && o.year === year
  );
  return obs ? obs.value : null;
}

export function getYearsWithData(indicatorId: string): number[] {
  const years = new Set<number>();
  observations
    .filter((o) => o.indicatorId === indicatorId)
    .forEach((o) => years.add(o.year));
  return Array.from(years).sort();
}

export function getCountriesWithData(indicatorId: string, year: number): string[] {
  return [...new Set(
    observations
      .filter((o) => o.indicatorId === indicatorId && o.year === year)
      .map((o) => o.countryId)
  )];
}
