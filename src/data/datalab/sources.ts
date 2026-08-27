import { DataSource } from "@/types/datalab";

export const dataSources: DataSource[] = [
  {
    id: "demo_asean_youth_survey",
    title: "ASEAN Youth Perspectives Survey (Demonstration)",
    organization: "ASEAN Youth Research Network (Demo)",
    url: "#",
    publicationDate: "2026-01-15",
    accessedDate: "2026-08-25",
    sourceType: "original_research",
  },
  {
    id: "demo_world_bank",
    title: "World Development Indicators (Demonstration Subset)",
    organization: "World Bank (Demo Values)",
    url: "#",
    publicationDate: "2025-06-01",
    accessedDate: "2026-08-25",
    sourceType: "external",
  },
  {
    id: "demo_ilo",
    title: "ILO Youth Employment Statistics (Demonstration Subset)",
    organization: "International Labour Organization (Demo Values)",
    url: "#",
    publicationDate: "2025-09-01",
    accessedDate: "2026-08-25",
    sourceType: "external",
  },
  {
    id: "demo_asean_secretariat",
    title: "ASEAN Statistical Yearbook (Demonstration Subset)",
    organization: "ASEAN Secretariat (Demo Values)",
    url: "#",
    publicationDate: "2025-12-01",
    accessedDate: "2026-08-25",
    sourceType: "external",
  },
];

export function getSourceById(id: string): DataSource | undefined {
  return dataSources.find((s) => s.id === id);
}
