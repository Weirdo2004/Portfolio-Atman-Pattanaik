"use client";

import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { profile } from "@/lib/knowledge";
import { cn } from "@/lib/utils";

type Props = {
  inChat: boolean;
  onHome: () => void;
};

export function SiteHeader({ inChat, onHome }: Props) {
  return (
    <header className="sticky top-0 z-40 flex h-[4.5rem] items-center justify-between px-4 sm:px-6">
      <button
        onClick={onHome}
        className="glass group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 transition-transform hover:scale-[1.03] active:scale-95"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-soft text-sm font-black text-white shadow-glow">
          AP
        </span>
        <span className="text-sm font-semibold text-foreground">{profile.name}</span>
      </button>

      <div className="flex items-center gap-2">
        <motion.div
          initial={false}
          animate={{ width: inChat ? "auto" : 0, opacity: inChat ? 1 : 0 }}
          className="overflow-hidden"
        >
          <button
            onClick={onHome}
            className={cn(
              "glass flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground/80 transition-colors hover:text-accent",
              !inChat && "pointer-events-none"
            )}
          >
            <Home className="h-4 w-4" />
            Home
          </button>
        </motion.div>
        <ThemeToggle />
      </div>
    </header>
  );
}
