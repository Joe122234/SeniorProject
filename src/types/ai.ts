export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  timestamp: Date;
}

export interface ChatSource {
  title: string;
  type: "country" | "law" | "research" | "policy";
  id: string;
  relevance: number;
}

export interface AiSession {
  id: string;
  messages: ChatMessage[];
  createdAt: Date;
}
