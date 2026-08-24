import type { Metadata } from "next";
import KnowledgeGraph from "@/components/graph/KnowledgeGraph";

export const metadata: Metadata = {
  title: "Knowledge Graph",
  description:
    "Visualize how laws, policies, businesses, and youth issues connect across ASEAN.",
};

export default function GraphPage() {
  return <KnowledgeGraph />;
}
