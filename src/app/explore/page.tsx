import type { Metadata } from "next";
import AseanMap from "@/components/explore/AseanMap";

export const metadata: Metadata = {
  title: "ASEAN Explorer",
  description:
    "Interactive map of Southeast Asia. Explore how laws, politics, and institutions shape youth opportunities across ASEAN.",
};

export default function ExplorePage() {
  return (
    <div>
      <AseanMap />
    </div>
  );
}
