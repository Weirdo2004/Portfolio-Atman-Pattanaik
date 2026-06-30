"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { EMOTION_SRC, type Emotion } from "@/lib/emotions";
import { cn } from "@/lib/utils";

type Props = {
  emotion: Emotion;
  size?: number;
  className?: string;
  glow?: boolean;
  float?: boolean;
  priority?: boolean;
};

export function PersonaAvatar({
  emotion,
  size = 96,
  className,
  glow = true,
  float = false,
  priority = false,
}: Props) {
  return (
    <div
      className={cn("relative", float && "animate-float", className)}
      style={{ width: size, height: size }}
    >
      {glow && (
        <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-[conic-gradient(from_0deg,#a855f7,#ec4899,#fb923c,#22d3ee,#a855f7)] opacity-60 blur-xl" />
      )}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={emotion}
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.6, opacity: 0, rotate: 8 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="absolute inset-0 overflow-hidden rounded-full ring-1 ring-border/15"
        >
          <Image
            src={EMOTION_SRC[emotion]}
            alt={`Atman feeling ${emotion}`}
            fill
            sizes={`${size}px`}
            priority={priority}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
