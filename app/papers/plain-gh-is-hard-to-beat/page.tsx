import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import "./paper.css";
import { CiteThis, PaperLinks } from "@/components/PaperCitation";
import { PaperContents, SiteLink } from "@/components/PaperNav";
import { anchorHtml } from "@/lib/paper-anchors";
import { PAPERS, citationMeta } from "@/lib/papers";

const PAPER = PAPERS["plain-gh-is-hard-to-beat"];

const TITLE =
  "Plain gh Is Hard to Beat: What It Costs an AI Agent to Read GitHub Through gh, gh-axi, GitHub's MCP Server and a Drop-in Replacement";

export const metadata: Metadata = {
  title: `${TITLE} | Multimode AI`,
  description:
    "Some GitHub tools are now designed specially for agents, on the claim that they cost fewer tokens than the tools people use. We tested that claim. Our main finding is a negative one for tool builders: plain gh is already very good for agents.",
  openGraph: {
    title: TITLE,
    description:
      "The two agent-specific tools cost more than plain gh. Across tools, cost followed the number of round trips between the agent and the tool far more than the size of each output.",
    url: "https://multimodeai.com/papers/plain-gh-is-hard-to-beat",
    type: "article",
  },
  // Set here so the site-wide card title (which carries an em dash) is not inherited.
  twitter: {
    card: "summary",
    title: TITLE,
    description:
      "The two agent-specific tools cost more than plain gh. Across tools, cost followed the number of round trips between the agent and the tool far more than the size of each output.",
  },
  // Set here so the site-wide keywords (written for another product) are not inherited.
  keywords: [
    "LLM agents",
    "tool use",
    "command-line interfaces",
    "Model Context Protocol",
    "token cost",
    "benchmarks",
  ],
  other: citationMeta(PAPER),
};

// Rendered once at build time. The body is the article's HTML; the PDF is built
// separately from papers/plain-gh-is-hard-to-beat/main.tex, so a change to the
// text, tables or references belongs in both. Styling lives in paper.css.
export const dynamic = "force-static";

const body = fs.readFileSync(
  path.join(process.cwd(), "app/papers/plain-gh-is-hard-to-beat/article-body.html"),
  "utf8",
);

// The PDF link goes right after the paper's header (title, byline, date) and
// the contents list right after the abstract. Every heading, table caption and
// figure gets an id and a small anchor link (lib/paper-anchors.ts).
const HEADER_END = "</header>";
const headerIndex = body.indexOf(HEADER_END);
const headerEnd = headerIndex === -1 ? 0 : headerIndex + HEADER_END.length;
const header = body.slice(0, headerEnd);
const { html: article, contents } = anchorHtml(body.slice(headerEnd));
const ABSTRACT_END = "</section>";
const abstractIndex = article.indexOf(ABSTRACT_END);
const abstractEnd = abstractIndex === -1 ? 0 : abstractIndex + ABSTRACT_END.length;

export default function Page() {
  return (
    <div className="ghp">
      <main>
        <SiteLink />
        <div dangerouslySetInnerHTML={{ __html: header }} />
        <PaperLinks paper={PAPER} />
        <div dangerouslySetInnerHTML={{ __html: article.slice(0, abstractEnd) }} />
        <PaperContents items={contents} />
        <div dangerouslySetInnerHTML={{ __html: article.slice(abstractEnd) }} />
        <CiteThis paper={PAPER} />
      </main>
    </div>
  );
}
