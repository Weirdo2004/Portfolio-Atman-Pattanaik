import type { Emotion } from "./emotions";
import type { Message, RichBlock } from "./chat-types";
import { uid } from "./utils";
import {
  profile,
  education,
  experience,
  projects,
  skills,
  leadership,
  certificates,
  funFacts,
} from "./knowledge";

type Reply = {
  text: string;
  emotion: Emotion;
  blocks?: RichBlock[];
  suggestions?: string[];
};

const DEFAULT_SUGGESTIONS = [
  "Tell me about your projects",
  "What are your skills?",
  "Your experience?",
  "How can I reach you?",
];

const contactBlock: RichBlock = {
  type: "links",
  items: [
    { label: "Email", href: profile.links.email, kind: "email" },
    { label: "GitHub", href: profile.links.github, kind: "github" },
    { label: "LinkedIn", href: profile.links.linkedin, kind: "linkedin" },
    { label: "Download CV", href: "/Atman-Pattanaik-CV.pdf", kind: "resume" },
  ],
};

// Smart matcher:
//  - multi-word keys ("who are you") → phrase match with boundaries
//  - short keys (<= 3 chars, e.g. "hi", "yo", "ai", "ml") → exact word only,
//    so they don't fire inside "this"/"your"/"email"/"html"
//  - longer keys ("project") → prefix match so plurals ("projects") still hit
const projectsReply: Reply = {
  text: "Here's some of my favorite work — I love projects where ML, LLMs and real products collide. 🤖✨",
  emotion: "yeah",
  blocks: [{ type: "projects", items: projects }],
  suggestions: ["Tell me about Kaksha", "What's your ML stack?", "How can I contact you?"],
};

function has(q: string, ...keys: string[]) {
  const tokens = q.split(/[^a-z0-9]+/i).filter(Boolean);
  return keys.some((raw) => {
    const key = raw.toLowerCase().trim();
    if (key.includes(" ")) {
      const esc = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z0-9])${esc}($|[^a-z0-9])`, "i").test(q);
    }
    return tokens.some((t) =>
      key.length <= 3 ? t === key : t === key || t.startsWith(key)
    );
  });
}

// The brain. Rule-based today; swap this single function for a RAG API call later.
export function generateReply(raw: string): Reply {
  const q = raw.toLowerCase().trim();

  // Greetings
  if (has(q, "hi", "hii", "hey", "hello", "yo", "sup", "namaste", "what's up", "whats up")) {
    return {
      text: `Hey there! 👋 I'm **${profile.firstName}** — well, his AI twin. ${profile.tagline}\n\nAsk me about my projects, skills, experience, or just say hi. What's on your mind?`,
      emotion: "yeah",
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  // Thanks
  if (has(q, "thank", "thanks", "thx", "appreciate")) {
    return {
      text: "Aw, you're welcome! 🙏 That genuinely means a lot. Anything else you'd like to know about my work?",
      emotion: "thanks",
      suggestions: ["Show me a cool project", "What's your tech stack?", "How do I hire you?"],
    };
  }

  // Named projects beat the generic "tell me about" intent.
  if (has(q, "kaksha", "disease", "deterioration", "chronic", "summarizer")) {
    return projectsReply;
  }

  // Who are you / about / me
  if (has(q, "who are you", "about yourself", "tell me about", "yourself", "who is", "background", "bio", "intro")) {
    return {
      text: `I'm **${profile.name}**, an ${profile.title} based in ${profile.location}. 🚀\n\n${profile.summary}\n\nRight now I'm a CS undergrad at **${education.school}** (GPA **${education.gpa}**) and interning as a Mobile App Developer.`,
      emotion: "ok",
      blocks: [
        {
          type: "stat",
          items: [
            { label: "GPA", value: education.gpa },
            { label: "Projects shipped", value: `${projects.length}+` },
            { label: "Hackathon finalist", value: "Google SC" },
          ],
        },
      ],
      suggestions: ["What have you built?", "Your education?", "What are you best at?"],
    };
  }

  // Education
  if (has(q, "education", "study", "college", "university", "degree", "vit", "gpa", "cgpa", "school", "coursework", "course")) {
    return {
      text: `🎓 I'm pursuing a **${education.degree}** at **${education.school}** (${education.period}) with a CGPA of **${education.gpa}**.\n\n**Key coursework:**\n${education.coursework.map((c) => `- ${c}`).join("\n")}`,
      emotion: "ok",
      suggestions: ["What projects did you build?", "Any certifications?", "Your skills?"],
    };
  }

  // Projects
  if (has(q, "project", "built", "build", "made", "portfolio", "work you", "showcase", "research")) {
    return projectsReply;
  }

  // Skills
  if (has(q, "skill", "tech", "stack", "language", "framework", "tool", "good at", "expertise", "know", "ml", "machine learning", "ai", "llm", "rag")) {
    return {
      text: "My toolkit spans ML/DL, LLM apps, and full-stack/mobile product work. Here's the breakdown: 🛠️",
      emotion: "ok",
      blocks: [{ type: "chips", groups: skills }],
      suggestions: ["Show projects using these", "Your strongest area?", "Your experience?"],
    };
  }

  // Experience / work / internship
  if (has(q, "experience", "intern", "job", "work", "company", "braincell", "career", "professional")) {
    const e = experience[0];
    return {
      text: `💼 Currently I'm a **${e.role}** at **${e.company}** (${e.period}).\n\n${e.points.map((p) => `- ${p}`).join("\n")}\n\nI've also led teams as a **${leadership[0].role}** — ${leadership[0].detail}`,
      emotion: "ok",
      suggestions: ["What tech do you use at work?", "Show me your projects", "Contact you?"],
    };
  }

  // Contact / hire
  if (has(q, "contact", "reach", "email", "hire", "connect", "linkedin", "github", "resume", "cv", "talk", "available", "opportunit", "recruit", "get in touch")) {
    return {
      text: "Let's connect! 🤝 I'm open to internships, collaborations and interesting AI problems. Here's where to find me:",
      emotion: "thanks",
      blocks: [contactBlock],
      suggestions: ["What roles are you after?", "Show me your best project", "Tell me a fun fact"],
    };
  }

  // Certificates
  if (has(q, "certificat", "certified", "deeplearning", "stanford", "specialization")) {
    return {
      text: `📜 Certifications I'm proud of:\n${certificates.map((c) => `- ${c}`).join("\n")}`,
      emotion: "ok",
      suggestions: ["Your ML projects?", "Your skills?", "Contact you?"],
    };
  }

  // Leadership / activities
  if (has(q, "leadership", "lead", "team", "outreach", "sponsor", "activit", "volunteer", "club")) {
    const l = leadership[0];
    return {
      text: `🧑‍🤝‍🧑 **${l.role}** (${l.period})\n\n${l.detail}`,
      emotion: "yeah",
      suggestions: ["Your projects?", "Your experience?", "Contact you?"],
    };
  }

  // Fun
  if (has(q, "fun", "hobby", "hobbies", "fact", "interesting", "cool", "joke", "free time", "weird", "secret")) {
    const fact = funFacts[Math.floor(Math.random() * funFacts.length)];
    return {
      text: `😄 Fun fact: ${fact}`,
      emotion: "aww",
      suggestions: ["Tell me another", "Show your projects", "What are your skills?"],
    };
  }

  // Wow / impressive
  if (has(q, "wow", "amazing", "impressive", "awesome", "nice", "great")) {
    return {
      text: "Right?! 😄 I get pretty excited about this stuff too. Want me to show you the project I'm proudest of?",
      emotion: "surprised",
      suggestions: ["Yes, show me!", "What's your tech stack?", "Contact you?"],
    };
  }

  // Fallback — politely confused, with guidance
  return {
    text: `Hmm, I'm not 100% sure I caught that 🤔 — I'm still a rule-based version of ${profile.firstName}'s AI (the full RAG brain is coming soon!).\n\nTry asking me about my **projects**, **skills**, **experience**, or how to **contact** me.`,
    emotion: "confused",
    suggestions: DEFAULT_SUGGESTIONS,
  };
}

export function buildAssistantMessage(raw: string): Message {
  const r = generateReply(raw);
  return {
    id: uid(),
    role: "assistant",
    text: r.text,
    emotion: r.emotion,
    blocks: r.blocks,
    suggestions: r.suggestions,
  };
}

// Quick-prompt presets for the category pills.
export const CATEGORY_PROMPTS: Record<string, string> = {
  Me: "Who are you? Tell me about yourself.",
  Projects: "Show me your projects",
  Skills: "What are your skills and tech stack?",
  Fun: "Tell me a fun fact about you",
  Contact: "How can I contact you?",
};
