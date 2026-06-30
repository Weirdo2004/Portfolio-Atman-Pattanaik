// Client-side rate limiting for the free-tier LLM quota.
// UX layer only — the server enforces the real caps. This gives instant,
// friendly feedback (cooldown + daily cap) without a round-trip.

// Defaults are the production values (30s cooldown, 5/day). Override locally via
// .env.local (NEXT_PUBLIC_CHAT_COOLDOWN_MS / NEXT_PUBLIC_CHAT_DAILY_CAP) for testing.
const COOLDOWN_MS = Number(process.env.NEXT_PUBLIC_CHAT_COOLDOWN_MS ?? 30_000);
const DAILY_CAP = Number(process.env.NEXT_PUBLIC_CHAT_DAILY_CAP ?? 5);
const KEY = "atman_chat_usage";

type Usage = { date: string; count: number; lastSent: number };

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function read(): Usage {
  if (typeof window === "undefined") return { date: today(), count: 0, lastSent: 0 };
  try {
    const u = JSON.parse(localStorage.getItem(KEY) || "");
    if (u && u.date === today()) return u;
  } catch {
    /* fall through */
  }
  return { date: today(), count: 0, lastSent: 0 };
}

function write(u: Usage) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(u));
}

export type LimitResult =
  | { ok: true }
  | { ok: false; reason: "cooldown"; waitSeconds: number }
  | { ok: false; reason: "cap" };

export function checkLimit(): LimitResult {
  const u = read();
  const now = Date.now();
  const since = now - u.lastSent;
  if (since < COOLDOWN_MS) {
    return { ok: false, reason: "cooldown", waitSeconds: Math.ceil((COOLDOWN_MS - since) / 1000) };
  }
  if (u.count >= DAILY_CAP) {
    return { ok: false, reason: "cap" };
  }
  return { ok: true };
}

export function recordSend() {
  const u = read();
  write({ date: today(), count: u.count + 1, lastSent: Date.now() });
}

export const LIMITS = { COOLDOWN_MS, DAILY_CAP };
