"use client";

import { useState, useRef, useEffect } from "react";
import { Send, AlertTriangle } from "lucide-react";
import type { ChatMessage } from "@/types/ai";

export default function ResearchDesk() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Welcome to the Research Desk. I can help you explore how laws, politics, and institutions affect young people across ASEAN.\n\nAsk me anything about:\n• Country comparisons\n• Legal frameworks\n• Youth participation\n• Business regulations\n• Digital policy\n\nAll responses are grounded in the platform's data. This is an educational research tool — not legal advice.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: data.response ?? "No response generated.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const errorMsg: ChatMessage = {
        role: "assistant",
        content: "Connection error. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Research Desk
      </h1>
      <p className="mt-2 text-sm text-muted">
        AI-powered research assistant grounded in the platform&apos;s data.
      </p>

      {/* Disclaimer */}
      <div className="mt-4 flex items-start gap-2 border border-accent/30 bg-accent/5 p-3">
        <AlertTriangle size={14} className="mt-0.5 flex-shrink-0 text-accent" />
        <p className="text-xs text-muted">
          Educational research tool — not legal advice. AI responses are
          grounded in platform data and clearly distinguish evidence from
          interpretation.
        </p>
      </div>

      {/* Chat area */}
      <div className="mt-6 border border-border">
        <div className="h-[500px] overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-ink text-bg"
                    : "bg-surface text-ink"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-surface p-3 text-sm text-muted">
                <span className="animate-pulse">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-border p-4"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about ASEAN laws, politics, youth, or business..."
              className="flex-1 border border-border bg-bg px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-ink px-4 py-2 text-bg transition-colors hover:bg-ink/90 disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>

      {/* Example questions */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          Try asking
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[
            "How does employment law differ between Thailand and Singapore?",
            "What data protection frameworks exist in ASEAN?",
            "What barriers do young entrepreneurs face in Indonesia?",
            "How does ASEAN facilitate youth participation?",
          ].map((q) => (
            <button
              key={q}
              onClick={() => setInput(q)}
              className="border border-border px-3 py-1.5 text-xs text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
