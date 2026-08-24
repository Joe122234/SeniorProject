import type { Metadata } from "next";
import CorporateStructure from "@/components/simulator/CorporateStructure";

export const metadata: Metadata = {
  title: "Corporate Structure Explorer",
  description:
    "Click any part of a company to see what law applies.",
};

export default function CorporatePage() {
  return <CorporateStructure />;
}
