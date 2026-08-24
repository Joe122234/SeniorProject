import type { Metadata } from "next";
import ArgumentMapper from "@/components/ai/ArgumentMapper";

export const metadata: Metadata = {
  title: "Argument Mapper",
  description:
    "Organize claims into structured argument maps with evidence for and against.",
};

export default function ArgumentMapperPage() {
  return <ArgumentMapper />;
}
