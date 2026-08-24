import { NextRequest, NextResponse } from "next/server";
import { chatWithResearchDesk, type AiMessage } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { claim } = await req.json();

    const systemMessage: AiMessage = {
      role: "system",
      content: `You are an argument mapper for the ASEAN Youth, Law & Regional Futures platform. You organize claims into structured argument maps.

RULES:
1. Take the user's claim and organize it into a structured argument map.
2. Provide 3-4 points for each category.
3. Be balanced — present both supporting and opposing evidence.
4. Focus on ASEAN context where relevant.
5. Return ONLY valid JSON in this exact format:
{
  "claim": "...",
  "supporting": ["..."],
  "opposing": ["..."],
  "legalConsiderations": ["..."],
  "politicalConsiderations": ["..."],
  "businessConsiderations": ["..."],
  "evidenceGaps": ["..."]
}
6. Never make up specific statistics or studies. Reference general principles.`,
    };

    const userMessage: AiMessage = {
      role: "user",
      content: `Map this argument: ${claim}`,
    };

    const response = await chatWithResearchDesk([systemMessage, userMessage]);

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return NextResponse.json(parsed);
      }
    } catch {
      // Fall back
    }

    return NextResponse.json({
      claim,
      supporting: [response.slice(0, 500)],
      opposing: [],
      legalConsiderations: [],
      politicalConsiderations: [],
      businessConsiderations: [],
      evidenceGaps: [],
    });
  } catch (error) {
    console.error("Argument map API error:", error);
    return NextResponse.json({ error: "Mapping failed" }, { status: 500 });
  }
}
