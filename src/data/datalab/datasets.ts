import { Dataset } from "@/types/datalab";

export const datasets: Dataset[] = [
  {
    id: "demo_youth_dataset",
    name: "ASEAN Youth Indicators (Demonstration)",
    description: "Demonstration dataset covering 10 ASEAN countries across 12 youth, legal, political, economic, digital, and business indicators from 2020–2026. All values are plausible but fictional.",
    methodology: "Synthetic data generated for platform demonstration. Does not represent actual research findings.",
    version: "0.1.0-demo",
    lastUpdated: "2026-08-25",
    isDemo: true,
  },
];

export function getDatasetById(id: string): Dataset | undefined {
  return datasets.find((d) => d.id === id);
}
