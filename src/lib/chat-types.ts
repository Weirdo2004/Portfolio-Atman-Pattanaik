import type { Emotion } from "./emotions";
import type { Project } from "./knowledge";

export type Role = "user" | "assistant";

export type LinkChip = { label: string; href: string; kind: "email" | "github" | "linkedin" | "resume" };

// Rich content blocks an assistant message can render beyond plain text.
export type RichBlock =
  | { type: "projects"; items: Project[] }
  | { type: "chips"; groups: { group: string; items: string[] }[] }
  | { type: "links"; items: LinkChip[] }
  | { type: "stat"; items: { label: string; value: string }[] };

export type Message = {
  id: string;
  role: Role;
  text: string; // supports **bold** and "- " bullet lines
  emotion?: Emotion;
  blocks?: RichBlock[];
  suggestions?: string[];
};
