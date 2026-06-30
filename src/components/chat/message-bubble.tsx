"use client";

import { motion } from "framer-motion";
import type { Message } from "@/lib/chat-types";
import { PersonaAvatar } from "@/components/persona-avatar";
import { RichText } from "@/components/rich-text";
import { RichBlocks } from "./rich-blocks";
import { cn } from "@/lib/utils";

type Props = {
  message: Message;
  onSuggestion?: (text: string) => void;
};

export function MessageBubble({ message, onSuggestion }: Props) {
  const isUser = message.role === "user";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      className={cn("flex w-full gap-3", isUser ? "justify-end" : "justify-start")}
    >
      {!isUser && (
        <div className="mt-1 shrink-0">
          <PersonaAvatar emotion={message.emotion ?? "neutral"} size={40} glow={false} />
        </div>
      )}

      <div className={cn("max-w-[85%] sm:max-w-[80%]", isUser && "flex flex-col items-end")}>
        <div
          className={cn(
            "rounded-3xl px-4 py-3 text-sm shadow-soft",
            isUser
              ? "rounded-br-md bg-gradient-to-br from-accent to-accent-soft text-white"
              : "glass rounded-bl-md text-foreground"
          )}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
          ) : (
            <RichText text={message.text} />
          )}
          {!isUser && message.blocks && <RichBlocks blocks={message.blocks} />}
        </div>

        {!isUser && message.suggestions && message.suggestions.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {message.suggestions.map((s) => (
              <button
                key={s}
                onClick={() => onSuggestion?.(s)}
                className="rounded-full border border-border/15 bg-surface/50 px-3 py-1.5 text-xs font-medium text-foreground/70 transition-all hover:border-accent/40 hover:text-accent hover:shadow-glow"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
