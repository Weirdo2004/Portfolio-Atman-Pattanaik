"use client";

import { motion, type Variants } from "framer-motion";
import { Smile, Briefcase, Layers, PartyPopper, AtSign } from "lucide-react";
import { PersonaAvatar } from "@/components/persona-avatar";
import { ChatComposer } from "@/components/chat/chat-composer";
import { profile } from "@/lib/knowledge";
import { CATEGORY_PROMPTS } from "@/lib/responder";

const CATEGORIES = [
  { label: "Me", icon: Smile, color: "text-cyan-500" },
  { label: "Projects", icon: Briefcase, color: "text-emerald-500" },
  { label: "Skills", icon: Layers, color: "text-violet-500" },
  { label: "Fun", icon: PartyPopper, color: "text-pink-500" },
  { label: "Contact", icon: AtSign, color: "text-amber-500" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 130, damping: 18 } },
};

type Props = {
  onSend: (text: string) => void;
  onCategory: (label: string) => void;
};

export function Hero({ onSend, onCategory }: Props) {
  return (
    // pointer-events-none lets the fluid background react to the mouse;
    // interactive children re-enable pointer events individually.
    <div className="pointer-events-none relative flex h-[calc(100dvh-4.5rem)] flex-col items-center justify-start overflow-hidden px-4 pt-[5vh]">
      {/* giant name watermark (clipped by overflow-hidden) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex select-none justify-center">
        <span className="translate-y-1/3 text-[20vw] font-black leading-none tracking-tighter text-foreground/[0.045]">
          {profile.firstName}
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center"
      >
        {/* greeting */}
        <motion.p variants={item} className="text-2xl font-medium text-foreground/70 sm:text-2xl">
          Hey, I&apos;m {profile.firstName}
        </motion.p>

        {/* title — solid, no gradient, large */}
        <motion.h1
          variants={item}
          className="mt-1 text-10xl font-black leading-[0.95] tracking-tight text-foreground sm:text-8xl"
        >
          {profile.title}
        </motion.h1>

        {/* avatar — plain, no glow, larger */}
        <motion.div variants={item} className="my-8">
          <PersonaAvatar emotion="neutral" size={250} glow={false} float priority />
        </motion.div>

        {/* composer — translucent, blurred, no shadow */}
        <motion.div variants={item} className="pointer-events-auto w-full max-w-2xl">
          <ChatComposer onSend={onSend} variant="hero" placeholder="Ask me anything…" />
        </motion.div>

        {/* category buttons — icon over label, frosted, no shadow */}
        <motion.div
          variants={item}
          className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          {CATEGORIES.map(({ label, icon: Icon, color }) => (
            <button
              key={label}
              onClick={() => onCategory(label)}
              title={CATEGORY_PROMPTS[label]}
              className="group flex min-w-[96px] flex-col items-center gap-1.5 rounded-2xl border border-border/10 bg-surface/55 px-6 py-3 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-border/20 hover:bg-surface/75"
            >
              <Icon className={`h-5 w-5 ${color} transition-transform group-hover:scale-110`} />
              <span className="text-sm font-semibold text-foreground/80">{label}</span>
            </button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
