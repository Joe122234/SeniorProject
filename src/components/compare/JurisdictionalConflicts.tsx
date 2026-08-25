import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { JurisdictionalConflict, getConflictsByCountry } from "@/data/jurisdictional-conflicts";

interface JurisdictionalConflictsProps {
  countryCode: string;
  countryName: string;
}

const countryNames: Record<string, string> = {
  TH: "Thailand",
  SG: "Singapore",
  ID: "Indonesia",
  PH: "Philippines",
  VN: "Vietnam",
  MY: "Malaysia",
};

export function JurisdictionalConflicts({ countryCode, countryName }: JurisdictionalConflictsProps) {
  const conflicts = getConflictsByCountry(countryCode);

  if (conflicts.length === 0) {
    return (
      <div className="text-center py-8 text-[#000022]/50">
        No jurisdictional conflict data available for {countryName}.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {conflicts.map((conflict) => (
        <Card key={conflict.id} className="border border-[#000022]/10">
          <CardHeader>
            <CardTitle className="font-[family-name:var(--font-source-serif)] text-lg text-[#000022]">
              {conflict.title}
            </CardTitle>
            <p className="text-sm text-[#000022]/60">{conflict.description}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {conflict.conflicts.map((detail, idx) => {
              const countryLaw = detail.laws[countryCode];
              return (
                <div key={idx} className="border border-[#000022]/5 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-medium">
                      {detail.dimension}
                    </Badge>
                  </div>
                  {countryLaw && (
                    <div className="bg-[#FBFBFB] p-3 rounded border border-[#000022]/5">
                      <div className="text-xs text-[#000022]/50 mb-1">{countryName}&apos;s Law</div>
                      <div className="font-medium text-sm">{countryLaw.law}</div>
                      <div className="text-xs font-mono text-[#000022]/60">{countryLaw.provision}</div>
                      <p className="text-sm text-[#000022]/70 mt-1">{countryLaw.detail}</p>
                    </div>
                  )}
                  <div className="bg-amber-50 p-3 rounded border border-amber-200">
                    <div className="text-xs font-semibold text-amber-800 mb-1">Which Law Applies?</div>
                    <p className="text-sm text-amber-900">{detail.whichApplies}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
