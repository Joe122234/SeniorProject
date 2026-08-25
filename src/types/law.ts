export interface Law {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  category: LawCategory;
  summary: string;
  description: string;
  whoIsAffected: string[];
  problemAddressed: string;
  keyProvisions: string[];
  youthImplications: string;
  businessImplications: string;
  relatedLaws: string[];
  sources: Source[];
  effectiveDate: string;
  lastVerified: string;
  status: "active" | "amended" | "repealed";
  legalCitation: string;
  enforcementMechanism: string;
  penalties: string;
}

export type LawCategory =
  | "corporate"
  | "employment"
  | "digital"
  | "privacy"
  | "ip"
  | "consumer"
  | "youth"
  | "investment";

export interface Source {
  name: string;
  url?: string;
  type: "legislation" | "government" | "academic" | "report" | "news";
  date?: string;
}
