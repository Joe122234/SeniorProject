import type { Metadata } from "next";
import NegotiationSimulator from "@/components/simulator/NegotiationSimulator";

export const metadata: Metadata = {
  title: "ASEAN Negotiation Simulator",
  description:
    "Negotiate the Regional Youth Employment Framework as Thailand. See how ASEAN consensus works.",
};

export default function DiplomacyPage() {
  return <NegotiationSimulator />;
}
