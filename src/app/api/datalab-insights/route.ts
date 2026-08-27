import { NextRequest, NextResponse } from "next/server";
import { chatWithResearchDesk, type AiMessage } from "@/lib/ai";
import { getIndicatorById } from "@/data/datalab/indicators";
import { getCountryById } from "@/data/datalab/countries";
import { getObservations } from "@/data/datalab/observations";
import { calculateCorrelation, detectOutliers } from "@/lib/datalab-utils";

export async function POST(req: NextRequest) {
  try {
    const { xIndicator, yIndicator, year, selectedCountries, pinnedCountries, mode, query } = (await req.json()) as {
      xIndicator: string;
      yIndicator: string;
      year: number;
      selectedCountries: string[];
      pinnedCountries: string[];
      mode?: string;
      query?: string;
    };

    const xMeta = getIndicatorById(xIndicator);
    const yMeta = getIndicatorById(yIndicator);

    const allObs = getObservations({ year });
    const xObs = getObservations({ indicatorId: xIndicator, year });
    const yObs = getObservations({ indicatorId: yIndicator, year });

    const countryData = xObs.map((x) => {
      const y = yObs.find((o) => o.countryId === x.countryId);
      const country = getCountryById(x.countryId);
      return {
        name: country?.name ?? x.countryId,
        flag: country?.flag ?? "",
        x: x.value,
        y: y?.value ?? 0,
      };
    });

    const correlation = calculateCorrelation(xIndicator, yIndicator, year);
    const outliers = detectOutliers(xIndicator, year);

    const contextParts = [
      `Scatter plot: X = ${xMeta?.name} (${xMeta?.unit}), Y = ${yMeta?.name} (${yMeta?.unit}), Year = ${year}`,
      `Correlation: Pearson r = ${correlation?.pearsonR ?? "N/A"}, significance = ${correlation?.significance ?? "N/A"}`,
      `Countries plotted (${countryData.length}):`,
      ...countryData.map((c) => `  ${c.flag} ${c.name}: X=${c.x}, Y=${c.y}`),
    ];

    if (outliers.length > 0) {
      contextParts.push(`Outliers on X axis: ${outliers.map((o) => {
        const c = getCountryById(o.countryId);
        return `${c?.flag} ${c?.name} (${o.value})`;
      }).join(", ")}`);
    }

    if (selectedCountries.length > 0) {
      const profiles = selectedCountries.map((id) => {
        const c = getCountryById(id);
        return `${c?.flag} ${c?.name}: subregion=${c?.subregion}, income=${c?.income}, political=${c?.politicalSystem}`;
      });
      contextParts.push(`Selected countries: ${profiles.join("; ")}`);
    }

    const contextStr = contextParts.join("\n");

    let systemContent: string;
    let userContent: string;

    if (mode === "query" && query) {
      systemContent = `You are a data analyst for the ASEAN Youth, Law & Regional Futures platform. The user is asking a natural language question about the data visualization.

RULES:
1. This is DEMO DATA, not real research findings.
2. Reference specific countries and values from the data context.
3. Do not make causal claims.
4. Be concise — 2-3 sentences max.
5. If the question cannot be answered from the data, say so.`;

      userContent = `Data context:\n${contextStr}\n\nUser question: "${query}"\n\nRespond with JSON:\n{"answer": "brief text answer", "highlightCountries": ["countryId1", ...]}`;

      const messages: AiMessage[] = [
        { role: "system", content: systemContent },
        { role: "user", content: userContent },
      ];

      const response = await chatWithResearchDesk(messages);

      try {
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return NextResponse.json({
            insights: parsed.answer || response.slice(0, 500),
            highlightCountries: parsed.highlightCountries || [],
          });
        }
      } catch {
        // fall through
      }

      return NextResponse.json({ insights: response.slice(0, 500), highlightCountries: [] });
    }

    systemContent = `You are a data analyst for the ASEAN Youth, Law & Regional Futures platform. The user is exploring a scatter plot visualization.

RULES:
1. This is DEMO DATA — always note this is demonstration data, not real research findings.
2. Reference specific countries and values from the data context.
3. Provide 2-3 concise, specific analytical insights.
4. Do not make causal claims — use "may", "could", "suggests".
5. Focus on patterns, outliers, and comparisons.
6. Each insight should be 1-2 sentences.
7. Start each insight with a bullet point.`;

    userContent = `Data context:\n${contextStr}\n\nProvide 2-3 concise analytical insights about what this visualization reveals. Reference specific countries and values. Note this is DEMO DATA.`;

    const messages: AiMessage[] = [
      { role: "system", content: systemContent },
      { role: "user", content: userContent },
    ];

    const response = await chatWithResearchDesk(messages);

    return NextResponse.json({ insights: response });
  } catch (error) {
    console.error("Data lab insights API error:", error);
    return NextResponse.json({ insights: "Unable to generate insights at this time." });
  }
}
