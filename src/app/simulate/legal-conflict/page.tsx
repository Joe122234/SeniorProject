import type { Metadata } from "next";
import LegalConflictSimulator from "@/components/simulator/LegalConflictSimulator";

export const metadata: Metadata = {
  title: "Legal Conflict Simulator",
  description:
    "Navigate a founder dispute through the legal system.",
};

export default function LegalConflictPage() {
  return <LegalConflictSimulator />;
}
