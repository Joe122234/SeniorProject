import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IracAnalysis } from "@/data/legal-scenarios";

interface IracAnalysisCardProps {
  countryCode: string;
  countryName: string;
  analysis: IracAnalysis;
}

const sectionColors = {
  issue: "bg-blue-50 text-blue-900 border-l-blue-500",
  rule: "bg-amber-50 text-amber-900 border-l-amber-500",
  application: "bg-purple-50 text-purple-900 border-l-purple-500",
  conclusion: "bg-green-50 text-green-900 border-l-green-500",
};

export function IracAnalysisCard({ countryCode, countryName, analysis }: IracAnalysisCardProps) {
  return (
    <Card className="border border-[#000022]/10">
      <CardHeader className="pb-3">
        <CardTitle className="font-[family-name:var(--font-source-serif)] text-lg text-[#000022]">
          {countryName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className={`border-l-4 p-3 rounded-r ${sectionColors.issue}`}>
          <div className="text-xs font-semibold uppercase tracking-wide mb-1">Issue</div>
          <p className="text-sm leading-relaxed">{analysis.issue}</p>
        </div>
        <div className={`border-l-4 p-3 rounded-r ${sectionColors.rule}`}>
          <div className="text-xs font-semibold uppercase tracking-wide mb-1">Rule</div>
          <p className="text-sm leading-relaxed">{analysis.rule}</p>
        </div>
        <div className={`border-l-4 p-3 rounded-r ${sectionColors.application}`}>
          <div className="text-xs font-semibold uppercase tracking-wide mb-1">Application</div>
          <p className="text-sm leading-relaxed">{analysis.application}</p>
        </div>
        <div className={`border-l-4 p-3 rounded-r ${sectionColors.conclusion}`}>
          <div className="text-xs font-semibold uppercase tracking-wide mb-1">Conclusion</div>
          <p className="text-sm leading-relaxed">{analysis.conclusion}</p>
        </div>
        <div className="flex items-start gap-2 pt-1">
          <Badge variant="outline" className="text-xs font-mono shrink-0 mt-0.5">
            {analysis.citation}
          </Badge>
        </div>
        {analysis.penalty && (
          <div className="bg-red-50 border-l-4 border-l-red-500 p-3 rounded-r">
            <div className="text-xs font-semibold uppercase tracking-wide mb-1 text-red-900">Penalty</div>
            <p className="text-sm text-red-800 leading-relaxed">{analysis.penalty}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
