"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  onSend: (text: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  variant?: "hero" | "chat";
  placeholder?: string;
};

export function ChatComposer({
  onSend,
  disabled,
  autoFocus,
  variant = "chat",
  placeholder = "Ask me anything…",
}: Props) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);

  // auto-grow
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  }, [value]);

  const submit = () => {
    const t = value.trim();
    if (!t || disabled) return;
    onSend(t);
    setValue("");
  };

  const isHero = variant === "hero";

  return (
    <div
      className={cn(
        "flex items-end gap-2 transition-colors",
        isHero
          ? "rounded-full border border-border/10 bg-surface/55 p-2 pl-6 backdrop-blur-md focus-within:border-border/20 focus-within:bg-surface/70"
          : "glass-strong rounded-3xl p-2 pl-4"
      )}
    >
      <textarea
        ref={ref}
        rows={1}
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        placeholder={placeholder}
        className={cn(
          "max-h-[140px] flex-1 resize-none bg-transparent py-2.5 text-foreground placeholder:text-muted/70 focus:outline-none",
          isHero ? "text-base" : "text-sm"
        )}
      />
      <button
        onClick={submit}
        disabled={disabled || !value.trim()}
        aria-label="Send message"
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-accent text-white transition-all hover:scale-105 hover:bg-accent-soft active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100",
          isHero ? "h-11 w-11" : "h-9 w-9"
        )}
      >
        <ArrowUp className={isHero ? "h-5 w-5" : "h-4 w-4"} />
      </button>
    </div>
  );
}
