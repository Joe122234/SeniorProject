export interface ResearchFinding {
  id: string;
  title: string;
  category: string;
  country: string;
  finding: string;
  evidence: string;
  source: string;
  confidence: "high" | "medium" | "low";
  isDemo: boolean;
}

export interface SurveyResponse {
  id: string;
  country: string;
  ageGroup: string;
  topic: string;
  concern: string;
  level: number;
  isDemo: boolean;
}
