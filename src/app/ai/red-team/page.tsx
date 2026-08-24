import type { Metadata } from "next";
import PolicyRedTeam from "@/components/ai/PolicyRedTeam";

export const metadata: Metadata = {
  title: "Policy Red Team",
  description:
    "Stress-test your policy proposal. AI identifies risks, obstacles, and gaps.",
};

export default function RedTeamPage() {
  return <PolicyRedTeam />;
}
