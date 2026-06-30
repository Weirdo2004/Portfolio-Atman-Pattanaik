"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Message } from "@/lib/chat-types";
import { MessageBubble } from "./message-bubble";
import { TypingIndicator } from "./typing-indicator";
import { ChatComposer } from "./chat-composer";
import { PersonaAvatar } from "@/components/persona-avatar";
import { EMOTION_CAPTION, type Emotion } from "@/lib/emotions";

type Props = {
  messages: Message[];
  loading: boolean;
  currentEmotion: Emotion;
  onSend: (text: string) => void;
};

export function ChatView({ messages, loading, currentEmotion, onSend }: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pointer-events-auto mx-auto flex h-[calc(100dvh-4.5rem)] w-full max-w-3xl flex-col px-4"
    >
      {/* live persona header */}
      <div className="flex flex-col items-center gap-1 py-4">
        <PersonaAvatar emotion={currentEmotion} size={90} float priority />
        <AnimatePresence mode="wait">
          <motion.span
            key={currentEmotion}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs font-medium text-muted"
          >
            {EMOTION_CAPTION[currentEmotion]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* messages */}
      <div className="flex-1 space-y-5 overflow-y-auto px-1 pb-4">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} onSuggestion={onSend} />
        ))}
        <AnimatePresence>{loading && <TypingIndicator key="typing" />}</AnimatePresence>
        <div ref={endRef} />
      </div>

      {/* composer */}
      <div className="pb-4 pt-1">
        <ChatComposer onSend={onSend} disabled={loading} autoFocus variant="chat" />
        <p className="mt-2 text-center text-[11px] text-muted/70">
          Answers are AI-generated from Atman&apos;s resume &amp; notes.
        </p>
      </div>
    </motion.div>
  );
}
