export type IndicatorCategory = "youth" | "legal" | "political" | "economic" | "digital" | "business";

export type DataSourceType = "original_research" | "external";

export type DataQuality = "high" | "medium" | "limited" | "unverified";

export type AseanSubregion = "mainland" | "maritime";

export type IncomeCategory = "high" | "upper_middle" | "lower_middle" | "low";

export type PoliticalSystem = "democracy" | "hybrid" | "authoritarian";

export interface Indicator {
  id: string;
  name: string;
  description: string;
  category: IndicatorCategory;
  unit: string;
  sourceType: DataSourceType;
  sourceName: string;
  methodology: string;
  yearAvailableFrom: number;
  yearAvailableTo: number;
  quality: DataQuality;
}

export interface DataSource {
  id: string;
  title: string;
  organization: string;
  url: string;
  publicationDate: string;
  accessedDate: string;
  sourceType: DataSourceType;
}

export interface Dataset {
  id: string;
  name: string;
  description: string;
  methodology: string;
  version: string;
  lastUpdated: string;
  isDemo: boolean;
}

export interface Observation {
  id: string;
  countryId: string;
  indicatorId: string;
  year: number;
  value: number;
  sourceId: string;
  datasetId: string;
  verified: boolean;
  notes?: string;
}

export interface DatalabCountry {
  id: string;
  name: string;
  isoCode: string;
  flag: string;
  subregion: AseanSubregion;
  income: IncomeCategory;
  politicalSystem: PoliticalSystem;
  population: number;
  youthPopulation: number;
  gdp: number;
}

export interface AxisConfig {
  indicatorId: string;
}

export interface SizeConfig {
  type: "population" | "youth_population" | "gdp" | "indicator";
  indicatorId?: string;
}

export interface ColorConfig {
  type: "country" | "subregion" | "income" | "political_system" | "source_type";
}

export interface DatalabState {
  xIndicator: string;
  yIndicator: string;
  sizeConfig: SizeConfig;
  colorConfig: ColorConfig;
  year: number;
  selectedCountries: string[];
  pinnedCountries: string[];
  showTrails: boolean;
  filters: FilterState;
}

export interface FilterState {
  countries: string[];
  subregions: AseanSubregion[];
  incomeCategories: IncomeCategory[];
  indicatorCategories: IndicatorCategory[];
  sourceTypes: DataSourceType[];
}

export interface CorrelationResult {
  variableA: string;
  variableB: string;
  pearsonR: number;
  rSquared: number;
  sampleSize: number;
  significance: "high" | "medium" | "low" | "insufficient";
  interpretation: string;
}

export interface PatternQuery {
  fieldA: string;
  operatorA: "high" | "low";
  fieldB: string;
  operatorB: "high" | "low";
}

export interface OutlierResult {
  countryId: string;
  indicatorId: string;
  value: number;
  expectedRange: [number, number];
  deviation: number;
  explanation: string;
}
