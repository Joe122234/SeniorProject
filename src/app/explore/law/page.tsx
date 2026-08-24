import type { Metadata } from "next";
import LawExplorer from "@/components/law/LawExplorer";

export const metadata: Metadata = {
  title: "Law Explorer",
  description:
    "Browse legal frameworks across ASEAN. Understand who laws affect and what problems they address.",
};

export default function LawPage() {
  return <LawExplorer />;
}
