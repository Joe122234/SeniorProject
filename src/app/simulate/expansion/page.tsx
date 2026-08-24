import type { Metadata } from "next";
import ExpansionSimulator from "@/components/simulator/ExpansionSimulator";

export const metadata: Metadata = {
  title: "ASEAN Expansion Simulator",
  description:
    "Expand your company across ASEAN and see complexity grow.",
};

export default function ExpansionPage() {
  return <ExpansionSimulator />;
}
