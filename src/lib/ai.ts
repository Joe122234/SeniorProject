import { SYSTEM_PROMPT, GROQ_MODEL } from "./ai-prompts";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export interface AiMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function chatWithResearchDesk(
  messages: AiMessage[]
): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return "AI service not configured. Please set GROQ_API_KEY.";
  }

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.3,
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Groq API error:", error);
    return "I encountered an error processing your request. Please try again.";
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "No response generated.";
}
