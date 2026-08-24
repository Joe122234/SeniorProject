import type { Metadata } from "next";
import ComparatorTool from "@/components/compare/ComparatorTool";

export const metadata: Metadata = {
  title: "Country Comparator",
  description:
    "Compare ASEAN countries across legal, political, and youth dimensions.",
};

export default function ComparePage() {
  return <ComparatorTool />;
}
