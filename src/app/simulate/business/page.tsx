import type { Metadata } from "next";
import BusinessSimulator from "@/components/simulator/BusinessSimulator";

export const metadata: Metadata = {
  title: "Start a Business",
  description:
    "Put yourself inside the system. See how legal and political frameworks shape your business journey across ASEAN.",
};

export default function BusinessPage() {
  return <BusinessSimulator />;
}
