import type { Metadata } from "next";
import YouthVoiceMap from "@/components/data/YouthVoiceMap";

export const metadata: Metadata = {
  title: "Youth Voice Map",
  description:
    "Anonymous survey responses from young people across ASEAN.",
};

export default function YouthPage() {
  return <YouthVoiceMap />;
}
