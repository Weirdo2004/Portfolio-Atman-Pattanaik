import type { Emotion } from "./emotions";

const API_BASE =
  process.env.NEXT_PUBLIC_RAG_API_URL?.replace(/\/$/, "") || "http://localhost:8000";

export type RagReply = {
  text: string;
  emotion: Emotion;
  suggestions: string[];
};

// Calls the Python RAG service. Throws on network/HTTP error so the caller
// can fall back to the local rule-based responder.
export async function fetchRagReply(
  message: string,
  history: { role: string; text: string }[]
): Promise<RagReply> {
  const res = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });
  if (!res.ok) throw new Error(`RAG API ${res.status}`);
  const data = await res.json();
  return {
    text: String(data.answer ?? ""),
    emotion: (data.emotion ?? "neutral") as Emotion,
    suggestions: Array.isArray(data.suggestions) ? data.suggestions.slice(0, 3) : [],
  };
}
