import type { Metadata } from "next";
import ResearchDesk from "@/components/ai/ResearchDesk";

export const metadata: Metadata = {
  title: "Research Desk",
  description:
    "AI-powered research assistant grounded in the platform's ASEAN data.",
};

export default function AiPage() {
  return <ResearchDesk />;
}
