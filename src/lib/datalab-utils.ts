import { Observation, CorrelationResult, OutlierResult } from "@/types/datalab";
import { datalabCountries, getCountryById } from "@/data/datalab/countries";
import { indicators, getIndicatorById } from "@/data/datalab/indicators";
import { observations, getObservations } from "@/data/datalab/observations";

export function normalizeValue(value: number, min: number, max: number): number {
  return max === min ? 50 : ((value - min) / (max - min)) * 100;
}

export function getIndicatorRange(indicatorId: string, year: number): { min: number; max: number } {
  const obs = getObservations({ indicatorId, year });
  if (obs.length === 0) return { min: 0, max: 100 };
  const values = obs.map((o) => o.value);
  return { min: Math.min(...values), max: Math.max(...values) };
}

export function getBubbleData(
  xIndicator: string,
  yIndicator: string,
  sizeIndicator: string,
  year: number,
  countryFilter?: string[],
  sourceTypes?: string[]
): Array<{
  countryId: string;
  name: string;
  flag: string;
  x: number;
  y: number;
  size: number;
  population: number;
}> {
  const countries = countryFilter
    ? datalabCountries.filter((c) => countryFilter.includes(c.id))
    : datalabCountries;

  return countries
    .map((country) => {
      const xObs = observations.find(
        (o) => o.countryId === country.id && o.indicatorId === xIndicator && o.year === year &&
          (!sourceTypes || sourceTypes.length === 0 || sourceTypes.includes(o.sourceId === "demo_asean_youth_survey" ? "original_research" : "external"))
      );
      const yObs = observations.find(
        (o) => o.countryId === country.id && o.indicatorId === yIndicator && o.year === year &&
          (!sourceTypes || sourceTypes.length === 0 || sourceTypes.includes(o.sourceId === "demo_asean_youth_survey" ? "original_research" : "external"))
      );
      const sizeObs = sizeIndicator === "population"
        ? { value: country.population / 1000000 }
        : sizeIndicator === "youth_population"
        ? { value: country.youthPopulation / 100000 }
        : sizeIndicator === "gdp"
        ? { value: country.gdp / 10000000000 }
        : observations.find(
            (o) => o.countryId === country.id && o.indicatorId === sizeIndicator && o.year === year
          );

      if (!xObs || !yObs || !sizeObs) return null;

      return {
        countryId: country.id,
        name: country.name,
        flag: country.flag,
        x: xObs.value,
        y: yObs.value,
        size: Math.max(sizeObs.value, 8),
        population: country.population,
      };
    })
    .filter(Boolean) as Array<{
      countryId: string;
      name: string;
      flag: string;
      x: number;
      y: number;
      size: number;
      population: number;
    }>;
}

export function getTrailData(
  countryId: string,
  xIndicator: string,
  yIndicator: string,
  years: number[]
): Array<{ year: number; x: number; y: number }> {
  return years
    .map((year) => {
      const xObs = observations.find(
        (o) => o.countryId === countryId && o.indicatorId === xIndicator && o.year === year
      );
      const yObs = observations.find(
        (o) => o.countryId === countryId && o.indicatorId === yIndicator && o.year === year
      );
      if (!xObs || !yObs) return null;
      return { year, x: xObs.value, y: yObs.value };
    })
    .filter(Boolean) as Array<{ year: number; x: number; y: number }>;
}

export function calculateCorrelation(
  indicatorA: string,
  indicatorB: string,
  year: number
): CorrelationResult | null {
  const pairsA = getObservations({ indicatorId: indicatorA, year });
  const pairsB = getObservations({ indicatorId: indicatorB, year });

  const commonCountries = pairsA
    .map((a) => a.countryId)
    .filter((id) => pairsB.some((b) => b.countryId === id));

  if (commonCountries.length < 3) {
    return {
      variableA: indicatorA,
      variableB: indicatorB,
      pearsonR: 0,
      rSquared: 0,
      sampleSize: commonCountries.length,
      significance: "insufficient",
      interpretation: "Insufficient data points for correlation analysis. Need at least 3 countries with data in both indicators.",
    };
  }

  const valuesA = commonCountries.map((id) => pairsA.find((a) => a.countryId === id)!.value);
  const valuesB = commonCountries.map((id) => pairsB.find((b) => b.countryId === id)!.value);

  const n = valuesA.length;
  const meanA = valuesA.reduce((s, v) => s + v, 0) / n;
  const meanB = valuesB.reduce((s, v) => s + v, 0) / n;

  let num = 0, denA = 0, denB = 0;
  for (let i = 0; i < n; i++) {
    const dA = valuesA[i] - meanA;
    const dB = valuesB[i] - meanB;
    num += dA * dB;
    denA += dA * dA;
    denB += dB * dB;
  }

  const r = denA && denB ? num / Math.sqrt(denA * denB) : 0;
  const rSquared = r * r;
  const absR = Math.abs(r);

  const significance: CorrelationResult["significance"] =
    n < 5 ? "insufficient" : absR > 0.7 ? "high" : absR > 0.4 ? "medium" : "low";

  const strength = absR > 0.7 ? "strong" : absR > 0.4 ? "moderate" : "weak";
  const direction = r > 0 ? "positive" : "negative";

  const indA = getIndicatorById(indicatorA);
  const indB = getIndicatorById(indicatorB);

  return {
    variableA: indicatorA,
    variableB: indicatorB,
    pearsonR: Math.round(r * 1000) / 1000,
    rSquared: Math.round(rSquared * 1000) / 1000,
    sampleSize: n,
    significance,
    interpretation: `A ${strength} ${direction} correlation (r = ${Math.round(r * 1000) / 1000}, R\u00B2 = ${Math.round(rSquared * 1000) / 1000}) was observed between ${indA?.name ?? indicatorA} and ${indB?.name ?? indicatorB} across ${n} countries in ${year}. This does not imply causation.`,
  };
}

export function detectOutliers(
  indicatorId: string,
  year: number,
  threshold: number = 1.5
): OutlierResult[] {
  const obs = getObservations({ indicatorId, year });
  if (obs.length < 4) return [];

  const values = obs.map((o) => o.value);
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  const stdDev = Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length);

  if (stdDev === 0) return [];

  const indicator = getIndicatorById(indicatorId);

  return obs
    .map((o) => {
      const zScore = (o.value - mean) / stdDev;
      if (Math.abs(zScore) < threshold) return null;

      const country = getCountryById(o.countryId);
      const direction = zScore > 0 ? "higher" : "lower";
      const magnitude = Math.abs(zScore) > 2.5 ? "significantly" : "somewhat";

      return {
        countryId: o.countryId,
        indicatorId,
        value: o.value,
        expectedRange: [
          Math.round((mean - stdDev) * 10) / 10,
          Math.round((mean + stdDev) * 10) / 10,
        ] as [number, number],
        deviation: Math.round(zScore * 100) / 100,
        explanation: `${country?.flag} ${country?.name} has ${magnitude} ${direction} ${indicator?.name ?? indicatorId} (${o.value}) compared to the regional average (${Math.round(mean * 10) / 10}).`,
      };
    })
    .filter(Boolean) as OutlierResult[];
}

export function findCountriesByPercentile(
  indicatorId: string,
  year: number,
  percentileThreshold: number,
  direction: "above" | "below"
): string[] {
  const obs = getObservations({ indicatorId, year });
  if (obs.length === 0) return [];

  const sorted = [...obs].sort((a, b) => a.value - b.value);
  const cutoffIndex = Math.floor(sorted.length * (percentileThreshold / 100));
  const cutoffValue = direction === "above"
    ? sorted[Math.max(0, sorted.length - cutoffIndex - 1)]?.value ?? 0
    : sorted[Math.min(cutoffIndex, sorted.length - 1)]?.value ?? 0;

  return obs
    .filter((o) => direction === "above" ? o.value >= cutoffValue : o.value <= cutoffValue)
    .map((o) => o.countryId);
}

export function findCountriesMeetingCriteria(
  xIndicator: string,
  xThreshold: "high" | "low",
  yIndicator: string,
  yThreshold: "high" | "low",
  year: number
): string[] {
  const xObs = getObservations({ indicatorId: xIndicator, year });
  const yObs = getObservations({ indicatorId: yIndicator, year });

  const xValues = xObs.map((o) => o.value);
  const yValues = yObs.map((o) => o.value);

  const xMedian = median(xValues);
  const yMedian = median(yValues);

  return xObs
    .filter((x) => {
      const y = yObs.find((o) => o.countryId === x.countryId);
      if (!y) return false;
      const xMatch = xThreshold === "high" ? x.value >= xMedian : x.value < xMedian;
      const yMatch = yThreshold === "high" ? y.value >= yMedian : y.value < yMedian;
      return xMatch && yMatch;
    })
    .map((o) => o.countryId);
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function getDataCompleteness(indicatorId: string): Array<{
  countryId: string;
  total: number;
  filled: number;
  percentage: number;
  missingYears: number[];
}> {
  const indicator = getIndicatorById(indicatorId);
  if (!indicator) return [];

  const allYears: number[] = [];
  for (let y = indicator.yearAvailableFrom; y <= indicator.yearAvailableTo; y++) {
    allYears.push(y);
  }

  return datalabCountries.map((country) => {
    const filledYears = observations
      .filter((o) => o.countryId === country.id && o.indicatorId === indicatorId)
      .map((o) => o.year);
    const missingYears = allYears.filter((y) => !filledYears.includes(y));
    return {
      countryId: country.id,
      total: allYears.length,
      filled: filledYears.length,
      percentage: Math.round((filledYears.length / allYears.length) * 100),
      missingYears,
    };
  });
}

export function getAvailableYears(): number[] {
  return [...new Set(observations.map((o) => o.year))].sort();
}

export function datalabIdToExploreSlug(datalabId: string): string {
  const map: Record<string, string> = {
    TH: "thailand",
    SG: "singapore",
    MY: "malaysia",
    ID: "indonesia",
    PH: "philippines",
    VN: "vietnam",
    KH: "cambodia",
    LA: "laos",
    MM: "myanmar",
    BN: "brunei",
  };
  return map[datalabId] || datalabId.toLowerCase();
}

export function getCountryColor(countryId: string): string {
  const colors: Record<string, string> = {
    TH: "#EABA6B",
    SG: "#000022",
    MY: "#6B7280",
    ID: "#9CA3AF",
    PH: "#D1D5DB",
    VN: "#4B5563",
    KH: "#374151",
    LA: "#1F2937",
    MM: "#111827",
    BN: "#60A5FA",
  };
  return colors[countryId] || "#9CA3AF";
}

export function getSubregionColor(subregion: string): string {
  return subregion === "mainland" ? "#000022" : "#EABA6B";
}

export function getIncomeColor(income: string): string {
  const colors: Record<string, string> = {
    high: "#000022",
    upper_middle: "#EABA6B",
    lower_middle: "#6B7280",
    low: "#D1D5DB",
  };
  return colors[income] || "#9CA3AF";
}

export function getIndicatorStats(indicatorId: string, year: number) {
  const obs = getObservations({ indicatorId, year });
  if (obs.length === 0) return null;
  const values = obs.map((o) => o.value);
  const sorted = [...values].sort((a, b) => a - b);
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const median = sorted.length % 2
    ? sorted[Math.floor(sorted.length / 2)]
    : (sorted[Math.floor(sorted.length / 2) - 1] + sorted[Math.floor(sorted.length / 2)]) / 2;
  return { mean: Math.round(mean * 10) / 10, median: Math.round(median * 10) / 10, min, max, n: obs.length };
}

export function getCountryPercentileRank(indicatorId: string, countryId: string, year: number): number | null {
  const obs = getObservations({ indicatorId, year });
  if (obs.length < 3) return null;
  const countryObs = obs.find((o) => o.countryId === countryId);
  if (!countryObs) return null;
  const belowCount = obs.filter((o) => o.value < countryObs.value).length;
  return Math.round((belowCount / obs.length) * 100);
}
