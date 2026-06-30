"use client";

import { motion } from "framer-motion";
import { PersonaAvatar } from "@/components/persona-avatar";

// Shown while Atman is "thinking" — uses the confused/question memoji.
export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex items-end gap-3"
    >
      <PersonaAvatar emotion="question" size={40} glow={false} />
      <div className="glass flex items-center gap-1.5 rounded-3xl rounded-bl-md px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full bg-accent animate-bounce-dot"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </div>
    </motion.div>
  );
}
