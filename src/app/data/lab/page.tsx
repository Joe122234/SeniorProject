import { Suspense } from "react";
import { DataLab } from "@/components/datalab/DataLab";

export const metadata = {
  title: "ASEAN Youth Data Lab | ASEAN Youth, Law & Regional Futures",
  description: "Interactive research environment for exploring relationships between youth, law, politics, and economics across ASEAN.",
};

export default function DataLabPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center">
          <p className="text-sm text-[#6B7280]">Loading Data Lab...</p>
        </div>
      }
    >
      <DataLab />
    </Suspense>
  );
}
