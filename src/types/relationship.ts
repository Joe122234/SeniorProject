export interface GraphNode {
  id: string;
  label: string;
  type: "asean" | "law" | "politics" | "business" | "youth" | "policy" | "institution" | "evidence";
  description?: string;
  countryCode?: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type: RelationshipType;
}

export type RelationshipType =
  | "AFFECTS"
  | "REGULATES"
  | "IMPLEMENTS"
  | "CONTRADICTS"
  | "SUPPORTS"
  | "RELATED_TO"
  | "PART_OF"
  | "AMENDS"
  | "APPLIES_TO";

export interface Relationship {
  id: string;
  sourceId: string;
  targetId: string;
  sourceType: string;
  targetType: string;
  relationshipType: RelationshipType;
  description: string;
}
