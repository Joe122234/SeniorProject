import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface LegalMemoProps {
  scenarioTitle: string;
  scenarioDescription: string;
  selectedCountries: { code: string; name: string }[];
  answers: Record<string, string>;
  aiAnalysis?: string;
}

export function LegalMemo({
  scenarioTitle,
  scenarioDescription,
  selectedCountries,
  answers,
  aiAnalysis,
}: LegalMemoProps) {
  const timestamp = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="border border-[#000022]/20 bg-[#FBFBFB]">
      <CardHeader className="border-b border-[#000022]/10">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="font-[family-name:var(--font-source-serif)] text-xl text-[#000022]">
              Legal Analysis Memorandum
            </CardTitle>
            <p className="text-sm text-[#000022]/50 mt-1">ASEAN Youth, Law & Regional Futures Platform</p>
          </div>
          <div className="text-right text-xs text-[#000022]/40">
            <div>Date: {timestamp}</div>
            <div>Classification: Research Analysis</div>
            <div>Subject: {scenarioTitle}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        <div>
          <h3 className="font-[family-name:var(--font-source-serif)] font-semibold text-[#000022] mb-2">
            I. Question Presented
          </h3>
          <p className="text-sm text-[#000022]/80 leading-relaxed pl-4 border-l-2 border-[#EABA6B]">
            {scenarioDescription}
          </p>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-source-serif)] font-semibold text-[#000022] mb-2">
            II. Brief Answer
          </h3>
          <p className="text-sm text-[#000022]/80 leading-relaxed pl-4 border-l-2 border-[#EABA6B]">
            The legal feasibility varies significantly across {selectedCountries.length} ASEAN jurisdictions analyzed below.
            Key differences in regulatory frameworks, ownership restrictions, and enforcement mechanisms create
            a complex legal landscape requiring jurisdiction-specific analysis.
          </p>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-source-serif)] font-semibold text-[#000022] mb-2">
            III. Statement of Facts
          </h3>
          <div className="pl-4 border-l-2 border-[#EABA6B] space-y-2 text-sm text-[#000022]/80">
            {selectedCountries.map((c) => (
              <div key={c.code} className="flex items-start gap-2">
                <Badge variant="outline" className="text-xs shrink-0 mt-0.5">{c.code}</Badge>
                <span>{answers[c.code] || "No specific facts provided for this jurisdiction."}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-source-serif)] font-semibold text-[#000022] mb-2">
            IV. Discussion (IRAC Analysis by Jurisdiction)
          </h3>
          <p className="text-sm text-[#000022]/60 mb-3 pl-4">
            See jurisdiction-specific IRAC analyses above for each selected country.
          </p>
        </div>

        {aiAnalysis && (
          <div>
            <h3 className="font-[family-name:var(--font-source-serif)] font-semibold text-[#000022] mb-2">
              V. AI-Assisted Analysis
            </h3>
            <div className="pl-4 border-l-2 border-[#EABA6B] text-sm text-[#000022]/80 leading-relaxed whitespace-pre-line">
              {aiAnalysis}
            </div>
          </div>
        )}

        <div>
          <h3 className="font-[family-name:var(--font-source-serif)] font-semibold text-[#000022] mb-2">
            VI. Conclusion and Recommendations
          </h3>
          <div className="pl-4 border-l-2 border-[#EABA6B] space-y-2 text-sm text-[#000022]/80">
            <p>
              1. <strong>Jurisdiction Selection:</strong> Singapore offers the most favorable regulatory
              environment for technology startups with minimal foreign ownership restrictions and efficient
              incorporation.
            </p>
            <p>
              2. <strong>Compliance Priority:</strong> Data protection compliance should be prioritized
              across all jurisdictions, with particular attention to Singapore&apos;s strict 3-day breach
              notification and Thailand&apos;s PDPA consent requirements.
            </p>
            <p>
              3. <strong>Risk Mitigation:</strong> Engage local legal counsel in each target jurisdiction.
              Structural decisions (entity type, ownership, data flows) should be made with multi-jurisdictional
              compliance in mind.
            </p>
            <p>
              4. <strong>Ongoing Monitoring:</strong> Regulatory frameworks across ASEAN are evolving rapidly.
              Establish compliance monitoring processes to track legislative changes.
            </p>
          </div>
        </div>

        <div className="border-t border-[#000022]/10 pt-4 text-xs text-[#000022]/40">
          <p>
            This memorandum is prepared for educational and research purposes only. It does not constitute
            legal advice. Consult qualified legal counsel for jurisdiction-specific guidance.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
