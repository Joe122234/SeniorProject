import type { Metadata } from "next";
import PolicyBuilder from "@/components/simulator/PolicyBuilder";

export const metadata: Metadata = {
  title: "Policy Builder",
  description:
    "If you were ASEAN, what would you change? Design a policy and see its implications.",
};

export default function PolicyPage() {
  return <PolicyBuilder />;
}
