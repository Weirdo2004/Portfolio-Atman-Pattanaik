"use client";

import { motion } from "framer-motion";
import { Mail, FileDown, ArrowUpRight, Trophy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import type { LinkChip, RichBlock } from "@/lib/chat-types";

const linkIcon = {
  email: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  resume: FileDown,
} as const;

function LinksBlock({ items }: { items: LinkChip[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((l, i) => {
        const Icon = linkIcon[l.kind];
        return (
          <motion.a
            key={l.label}
            href={l.href}
            target={l.kind === "email" ? undefined : "_blank"}
            rel="noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            className="gradient-border group flex items-center gap-2 rounded-full bg-surface/70 px-4 py-2 text-sm font-medium text-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-glow"
          >
            <Icon className="h-4 w-4 text-accent" />
            {l.label}
            <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
          </motion.a>
        );
      })}
    </div>
  );
}

function ChipsBlock({ groups }: { groups: { group: string; items: string[] }[] }) {
  return (
    <div className="mt-3 space-y-3">
      {groups.map((g) => (
        <div key={g.group}>
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            {g.group}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {g.items.map((it, i) => (
              <motion.span
                key={it}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.02 * i }}
                className="rounded-lg border border-border/15 bg-surface/60 px-2.5 py-1 text-xs font-medium text-foreground/85"
              >
                {it}
              </motion.span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function StatBlock({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-2">
      {items.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 * i }}
          className="glass rounded-2xl p-3 text-center"
        >
          <div className="text-gradient text-lg font-bold">{s.value}</div>
          <div className="text-[10px] uppercase tracking-wide text-muted">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

function ProjectsBlock({ items }: { items: Extract<RichBlock, { type: "projects" }>["items"] }) {
  return (
    <div className="mt-3 space-y-3">
      {items.map((p, i) => (
        <motion.div
          key={p.name}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 * i, type: "spring", stiffness: 120, damping: 16 }}
          className="gradient-border group relative overflow-hidden rounded-2xl bg-surface/60 p-4 transition-all hover:-translate-y-1 hover:shadow-glow"
        >
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-semibold leading-tight text-foreground">{p.name}</h4>
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 rounded-full bg-foreground/5 p-1.5 text-muted transition-colors hover:bg-accent/15 hover:text-accent"
              aria-label="View on GitHub"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-0.5 text-xs text-muted">{p.period}</div>
          {p.award && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-medium text-amber-500">
              <Trophy className="h-3.5 w-3.5" />
              {p.award.replace("🏆 ", "")}
            </div>
          )}
          <p className="mt-2 text-sm text-foreground/75">{p.blurb}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function RichBlocks({ blocks }: { blocks: RichBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "links":
            return <LinksBlock key={i} items={b.items} />;
          case "chips":
            return <ChipsBlock key={i} groups={b.groups} />;
          case "stat":
            return <StatBlock key={i} items={b.items} />;
          case "projects":
            return <ProjectsBlock key={i} items={b.items} />;
          default:
            return null;
        }
      })}
    </>
  );
}
