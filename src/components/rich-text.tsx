import { Fragment } from "react";

// Minimal markdown: **bold**, "- " bullets, and blank-line paragraphs.
function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {p.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={i}>{p}</Fragment>;
  });
}

export function RichText({ text }: { text: string }) {
  const lines = text.split("\n");
  const out: React.ReactNode[] = [];
  let bullets: string[] = [];

  const flush = (key: string) => {
    if (bullets.length) {
      out.push(
        <ul key={key} className="my-1.5 space-y-1.5">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-2 text-foreground/80">
              <span className="mt-[2px] text-accent">▹</span>
              <span>{renderInline(b)}</span>
            </li>
          ))}
        </ul>
      );
      bullets = [];
    }
  };

  lines.forEach((line, i) => {
    if (line.startsWith("- ")) {
      bullets.push(line.slice(2));
    } else {
      flush(`ul-${i}`);
      if (line.trim() === "") {
        out.push(<div key={`sp-${i}`} className="h-2" />);
      } else {
        out.push(
          <p key={`p-${i}`} className="text-foreground/80">
            {renderInline(line)}
          </p>
        );
      }
    }
  });
  flush("ul-end");

  return <div className="space-y-0.5 leading-relaxed">{out}</div>;
}
