import { NextRequest, NextResponse } from "next/server";
import { chatWithResearchDesk, type AiMessage } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { proposal, context } = await req.json();

    const systemMessage: AiMessage = {
      role: "system",
      content: `You are a policy red team analyst for the ASEAN Youth, Law & Regional Futures platform. Your job is to stress-test policy proposals by identifying weaknesses, risks, and gaps.

RULES:
1. Be constructive but critical. Your job is to find problems, not cheerlead.
2. Organize your analysis into these exact categories: legalRisks, politicalObstacles, businessConcerns, implementationProblems, unintendedEffects, evidenceGaps
3. For each category, provide 2-4 specific, concrete points.
4. End with an overallAssessment (1-2 sentences).
5. Return ONLY valid JSON in this exact format:
{
  "legalRisks": ["..."],
  "politicalObstacles": ["..."],
  "businessConcerns": ["..."],
  "implementationProblems": ["..."],
  "unintendedEffects": ["..."],
  "evidenceGaps": ["..."],
  "overallAssessment": "..."
}
6. Base your analysis on what you know about ASEAN governance, legal systems, and youth policy.
7. Never make up specific laws or statistics. Reference general principles.`,
    };

    const userMessage: AiMessage = {
      role: "user",
      content: `Red team this policy proposal:\n\n${proposal}${context ? `\n\nContext: ${context}` : ""}`,
    };

    const response = await chatWithResearchDesk([systemMessage, userMessage]);

    // Try to parse JSON from response
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return NextResponse.json(parsed);
      }
    } catch {
      // Fall back to structured response
    }

    return NextResponse.json({
      legalRisks: [response.slice(0, 500)],
      politicalObstacles: ["Analysis returned in unstructured format"],
      businessConcerns: [],
      implementationProblems: [],
      unintendedEffects: [],
      evidenceGaps: [],
      overallAssessment: "See legal risks section for details.",
    });
  } catch (error) {
    console.error("Red team API error:", error);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
