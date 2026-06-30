"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FluidBackground } from "@/components/fluid-background";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { ChatView } from "@/components/chat/chat-view";
import type { Message } from "@/lib/chat-types";
import type { Emotion } from "@/lib/emotions";
import { buildAssistantMessage, CATEGORY_PROMPTS } from "@/lib/responder";
import { fetchRagReply } from "@/lib/rag-client";
import { checkLimit, recordSend, LIMITS } from "@/lib/limits";
import { uid } from "@/lib/utils";

export default function Page() {
  const [view, setView] = useState<"hero" | "chat">("hero");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [emotion, setEmotion] = useState<Emotion>("neutral");
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 3800);
  };

  // Free-text questions go to the RAG service (rate-limited). If the backend is
  // unreachable, fall back to the local rule-based responder so the site still works.
  const ask = async (text: string) => {
    if (loading) return;

    const limit = checkLimit();
    if (!limit.ok) {
      if (limit.reason === "cooldown") {
        showNotice(`⏳ One sec — give me ${limit.waitSeconds}s between questions.`);
      } else {
        showNotice(`You've used your ${LIMITS.DAILY_CAP} free questions for today 🙏 — try the buttons or come back tomorrow!`);
      }
      return;
    }
    recordSend();

    const prior = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((m) => [...m, { id: uid(), role: "user", text }]);
    setView("chat");
    setLoading(true);
    setEmotion("question");

    try {
      const r = await fetchRagReply(text, prior);
      setMessages((m) => [
        ...m,
        { id: uid(), role: "assistant", text: r.text, emotion: r.emotion, suggestions: r.suggestions },
      ]);
      setEmotion(r.emotion ?? "neutral");
    } catch {
      const reply = buildAssistantMessage(text); // offline fallback
      setMessages((m) => [...m, reply]);
      setEmotion(reply.emotion ?? "neutral");
    } finally {
      setLoading(false);
    }
  };

  // Category buttons use instant local rich responses — no LLM quota spent.
  const handleCategory = (label: string) => {
    if (loading) return;
    const prompt = CATEGORY_PROMPTS[label] ?? label;
    setMessages((m) => [...m, { id: uid(), role: "user", text: prompt }]);
    setView("chat");
    setLoading(true);
    setEmotion("question");
    setTimeout(() => {
      const reply = buildAssistantMessage(prompt);
      setMessages((m) => [...m, reply]);
      setEmotion(reply.emotion ?? "neutral");
      setLoading(false);
    }, 450);
  };

  const goHome = () => setView("hero");

  return (
    <>
      <FluidBackground />
      <SiteHeader inChat={view === "chat"} onHome={goHome} />
      <main className="pointer-events-none relative z-10">
        <AnimatePresence mode="wait">
          {view === "hero" ? (
            <Hero key="hero" onSend={ask} onCategory={handleCategory} />
          ) : (
            <ChatView
              key="chat"
              messages={messages}
              loading={loading}
              currentEmotion={emotion}
              onSend={ask}
            />
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="glass-strong pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-sm font-medium text-foreground shadow-lg"
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
