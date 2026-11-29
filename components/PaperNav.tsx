import type { ContentsItem } from "@/lib/paper-anchors";
import { anchorId, buildContents } from "@/lib/paper-anchors";
import "./paper-nav.css";

// Quiet navigation for the paper pages: a link back to the site above the
// title, and a contents list under the abstract. No sidebar, no boxes.

export function SiteLink() {
  return (
    <p className="paper-site-link print:hidden">
      <a href="/">multimodeai.com</a>
    </p>
  );
}

function Items({ items }: { items: ContentsItem[] }) {
  return (
    <ol>
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`}>{item.label}</a>
          {item.children.length > 0 ? <Items items={item.children} /> : null}
        </li>
      ))}
    </ol>
  );
}

export function PaperContents({ items }: { items: ContentsItem[] }) {
  return (
    <nav className="paper-contents print:hidden" aria-labelledby="contents-heading">
      <h2 id="contents-heading">Contents</h2>
      <Items items={items} />
    </nav>
  );
}

// For pages written in JSX: pass the section headings exactly as they appear
// on the page; level 3 entries nest under the preceding level 2 entry.
export function contentsFrom(headings: (string | [string])[]): ContentsItem[] {
  return buildContents(
    headings.map((h) =>
      typeof h === "string" ? { level: 2 as const, label: h } : { level: 3 as const, label: h[0] },
    ),
  );
}

// The plain text of a heading or caption written in JSX.
export function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

// A small "#" link that appears beside a heading or caption on hover or focus.
export function Anchor({ label, what }: { label: string; what: string }) {
  return (
    <a className="anchor" href={`#${anchorId(label)}`} aria-label={`Link to this ${what}`}>
      #
    </a>
  );
}
