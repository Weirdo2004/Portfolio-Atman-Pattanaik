// Maps Atman's Memoji emotions to avatar assets. This single source of truth
// is used by the chat avatar, the loading state, and the hero.

export type Emotion =
  | "neutral"
  | "aww"
  | "confused"
  | "ok"
  | "question"
  | "sorry"
  | "surprised"
  | "thanks"
  | "yeah";

export const EMOTION_SRC: Record<Emotion, string> = {
  neutral: "/avatars/neutral.jpeg",
  aww: "/avatars/aww.jpeg",
  confused: "/avatars/confused.jpeg",
  ok: "/avatars/ok.jpeg",
  question: "/avatars/question.jpeg",
  sorry: "/avatars/sorry.jpeg",
  surprised: "/avatars/surprised.jpeg",
  thanks: "/avatars/thanks.jpeg",
  yeah: "/avatars/yeah.jpeg",
};

// Short caption shown under the avatar to add personality.
export const EMOTION_CAPTION: Record<Emotion, string> = {
  neutral: "Ready when you are",
  aww: "Aww, you're sweet",
  confused: "Hmm, let me think…",
  ok: "Got it 👌",
  question: "Curious about that?",
  sorry: "My bad…",
  surprised: "Whoa, great one!",
  thanks: "Thank you!",
  yeah: "Let's gooo 🤘",
};
