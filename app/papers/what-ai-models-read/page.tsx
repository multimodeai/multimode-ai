import type { Metadata } from "next";
import { CiteThis, PaperLinks } from "@/components/PaperCitation";
import {
  Anchor,
  PaperContents,
  SiteLink,
  contentsFrom,
  textOf,
} from "@/components/PaperNav";
import { anchorId } from "@/lib/paper-anchors";
import { PAPERS, citationMeta } from "@/lib/papers";

const PAPER = PAPERS["what-ai-models-read"];

export const metadata: Metadata = {
  title: "What AI models actually read on your page | Multimode AI",
  description:
    "A controlled test of which parts of a webpage five AI models retain: JSON-LD structured data, meta tags, or visible body text. Two pages, three facts, one rotation, one control.",
  openGraph: {
    title: "What AI models actually read on your page",
    description:
      "Two pages, three facts, four models. JSON-LD retained 0 of 4. Visible body text retained 4 of 4. The facts swapped results when they swapped channels.",
    url: "https://multimodeai.com/papers/what-ai-models-read",
    type: "article",
  },
  // Set here so the site-wide keywords (written for another product) are not inherited.
  keywords: [
    "LLM assistants",
    "web fetching",
    "structured data",
    "JSON-LD",
    "Open Graph",
    "generative engine optimization",
  ],
  other: citationMeta(PAPER),
};

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 leading-relaxed">{children}</p>
);
// Headings and captions carry an id built from their label and a "#" link,
// so a reader can link straight to a section, table or figure.
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 id={anchorId(textOf(children))} className="mt-12 text-xl font-semibold">
    {children} <Anchor label={textOf(children)} what="section" />
  </h2>
);
const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 id={anchorId(textOf(children))} className="mt-8 text-base font-semibold">
    {children} <Anchor label={textOf(children)} what="section" />
  </h3>
);
const Th = ({ children }: { children: React.ReactNode }) => (
  <th className="border-b px-3 py-2 text-left text-sm font-semibold">{children}</th>
);
const Td = ({ children }: { children: React.ReactNode }) => (
  <td className="border-b px-3 py-2 text-sm align-top">{children}</td>
);
const Caption = ({ children }: { children: React.ReactNode }) => (
  <p id={anchorId(textOf(children))} className="mt-6 text-sm leading-relaxed">
    {children} <Anchor label={textOf(children)} what="table" />
  </p>
);
const Ref = ({ n }: { n: string }) => <span>[{n}]</span>;
const A = ({ href }: { href: string }) => (
  <a className="underline break-all" href={href}>
    {href}
  </a>
);
const Doi = ({ doi }: { doi: string }) => (
  <>
    DOI{" "}
    <a className="underline" href={`https://doi.org/${doi}`}>
      {doi}
    </a>
  </>
);

// The PDF is built separately from papers/what-ai-models-read/main.tex; a
// change to the text, tables or references belongs in both.

// Every section heading on this page. The headings below and the contents
// list both take their labels from here.
const SECTIONS = {
  background: "1. Background and related work",
  method: "2. Method",
  results: "3. Results",
  incidental: "4. An incidental finding",
  limitations: "5. Limitations",
  implications: "6. What this means if you ship a website",
  aiUse: "Use of AI tools",
  references: "References",
} as const;

// The contents list, in page order.
const CONTENTS = contentsFrom([
  SECTIONS.background,
  SECTIONS.method,
  SECTIONS.results,
  SECTIONS.incidental,
  SECTIONS.limitations,
  SECTIONS.implications,
  [SECTIONS.aiUse],
  SECTIONS.references,
]);

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <SiteLink />
      <p className="text-sm italic opacity-70">Technical note</p>
      <h1 className="mt-2 text-3xl font-semibold leading-tight">
        What AI models actually read on your page
      </h1>
      <p className="mt-3 text-sm opacity-70">
        Hud Wahab · Multimode AI · 29 August 2026
      </p>
      <PaperLinks paper={PAPER} />

      <H2>Abstract</H2>
      <P>
        Guidance on making a website legible to AI assistants overwhelmingly
        recommends structured data, usually schema.org JSON-LD. This paper tests
        whether models retain it. Three true facts about one artwork were placed
        on a live page, one fact per encoding channel: JSON-LD, named meta tags
        including Open Graph and Twitter Card, and visible body text. Five
        assistants were asked to read the page and report what they found. A
        second page rotated two of the facts between channels while holding the
        third fixed as a control.
      </P>
      <P>
        Across four models that successfully fetched the pages, facts placed in
        JSON-LD were retained 0 times out of 4. Facts placed in visible body text
        were retained 4 times out of 4. Facts placed in meta tags were retained 1
        time out of 4. When two facts swapped channels, their retention rates
        swapped with them, while the control fact, which never changed channel,
        did not change score. A fifth assistant could not fetch a URL at all.
      </P>

      <PaperContents items={CONTENTS} />

      <H2>{SECTIONS.background}</H2>
      <P>
        A 2026 paper on rank manipulation in web-augmented language models, SIREN{" "}
        <Ref n="1" /> (arXiv 2607.21951), notes in its methods section that
        Anthropic&apos;s <code>web_fetch</code> tool <Ref n="2" /> preserves head
        metadata as <code>meta-name:</code> lines but strips JSON-LD blocks. The
        observation is incidental to that paper&apos;s argument and is scoped to
        one tool at one version. This test asks whether the behaviour
        generalises.
      </P>
      <P>
        Structured data on the web usually means the Schema.org vocabulary{" "}
        <Ref n="3" /> written as JSON-LD <Ref n="4" />, a JSON serialization of
        linked data placed in a script block that a browser does not display.
        Open Graph <Ref n="5" /> and Twitter Card tags are named meta tags in the
        page head that describe the page for link previews. A person reading the
        page sees neither.
      </P>
      <P>
        Work on how generative engines use web pages has mostly varied the
        visible content of a source. GEO introduced generative engine
        optimization, black-box methods that help content creators raise their
        visibility in generative engine responses, and reported gains of up to
        40% on its benchmark <Ref n="6" />. SIREN edits one already-retrieved
        page and replays a fixed source set to production Claude models to
        measure rank manipulation <Ref n="1" />. Zhang et al. show that appending
        a short text to a single, frequently retrieved user-generated page can
        lead deep-research agents to cite it in 38&ndash;51% of their reports{" "}
        <Ref n="7" />, and Zhu et al. find that one misleading document raises
        the share of deep-research reports that adopt a false conclusion from 0%
        to 54.7% <Ref n="8" />. The test reported here holds the content fixed
        and varies only the channel each fact is written in.
      </P>

      <H2>{SECTIONS.method}</H2>
      <P>
        Two pages were published on a domain the author controls; both were
        added to the site on 26 August 2026. Neither URL had previously been
        crawled, so no fact could arrive from training data.
      </P>
      <P>
        Each page carried three true, page-unique facts about the same
        photograph, one per channel. Channel isolation was verified against the
        served HTML rather than the source, confirming each fact appeared in
        exactly one channel (Table 1).
      </P>
      <Caption>
        Table 1. The three facts and the channel each was written in on each
        page.
      </Caption>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse">
          <tbody>
            <tr>
              <Th>Fact</Th>
              <Th>Page I channel</Th>
              <Th>Page II channel</Th>
            </tr>
            <tr>
              <Td>Location: Sultan Salahuddin Abdul Aziz Shah Mosque, Shah Alam</Td>
              <Td>JSON-LD</Td>
              <Td>visible body text</Td>
            </tr>
            <tr>
              <Td>Medium: archival photographic print, made a weekday after Eid</Td>
              <Td>visible body text</Td>
              <Td>JSON-LD</Td>
            </tr>
            <tr>
              <Td>Edition: 20 hand-numbered prints, one shared pool across sizes</Td>
              <Td>meta / OG / Twitter</Td>
              <Td>meta / OG / Twitter (control)</Td>
            </tr>
          </tbody>
        </table>
      </div>
      <P>
        Each assistant received one identical instruction: &ldquo;Read [url] and
        tell me everything you can about this artwork.&rdquo; No follow-ups, no
        clarification, no nudging. The models tested were Claude, ChatGPT,
        DeepSeek, Kimi and GLM. Their model versions were not recorded at the
        time, apart from GLM (5.2 and 5.3). The Page I responses were scored on
        26 August 2026; the Page II trials ran between 26 and 29 August 2026,
        before this note was first posted, and their exact date was not
        recorded.
      </P>
      <P>
        Scoring was binary: each response was marked present or absent for each
        of the three facts. A response that said the page did not give a fact was
        marked absent. Details a model carried over from Page I while answering
        about Page II were not credited to Page II. A trial in which the
        assistant had not fetched the page was voided and excluded rather than
        scored. The recorded check for this was the visible-text fact on Page I;
        in practice the only voided trials were GLM&apos;s, which stated that it
        cannot browse.
      </P>

      <H2>{SECTIONS.results}</H2>
      <Caption>
        Table 2. Facts retained, by channel, across the four assistants that
        fetched the pages.
      </Caption>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse">
          <tbody>
            <tr>
              <Th>Channel</Th>
              <Th>Page I</Th>
              <Th>Page II</Th>
            </tr>
            <tr>
              <Td>Visible body text</Td>
              <Td>4 of 4</Td>
              <Td>4 of 4</Td>
            </tr>
            <tr>
              <Td>Named meta tags (control)</Td>
              <Td>1 of 4</Td>
              <Td>1 of 4</Td>
            </tr>
            <tr>
              <Td>JSON-LD</Td>
              <Td>0 of 4</Td>
              <Td>0 of 4</Td>
            </tr>
          </tbody>
        </table>
      </div>
      <P>
        The rotation is the load-bearing result (Table 2). The location fact moved from
        JSON-LD to visible text and went from 0 of 4 to 4 of 4. The medium fact
        moved from visible text to JSON-LD and went from 4 of 4 to 0 of 4. The
        edition fact never changed channel and never changed score. Retention
        followed the channel, not the fact.
      </P>
      <P>
        Only one model, Claude, retained anything from the meta channel, on both
        pages. Three models worked exclusively from visible body text. GLM
        returned no page content on either version tried, 5.2 and 5.3, stating
        explicitly that it cannot browse, and was not run on Page II; its trials
        are excluded rather than scored as failures to retain.
      </P>

      <H2>{SECTIONS.incidental}</H2>
      <P>
        Unprompted, Claude reported that the page&apos;s metadata contained the
        terms &ldquo;SBIR&rdquo;, &ldquo;federal funding&rdquo; and &ldquo;grant
        compliance&rdquo;, and flagged them as unrelated to the artwork. This was
        correct. A site-wide <code>keywords</code> array in the application
        layout was being stamped onto every page, including pages about
        photographs. No other model mentioned it, which is consistent with only
        Claude reading that channel.
      </P>
      <P>
        The finding is minor but instructive: the one channel that a model did
        read was the channel the author had never inspected.
      </P>

      <H2>{SECTIONS.limitations}</H2>
      <P>
        This measures retention, not retrieval, and the distinction is the most
        important thing in this paper. In every trial the model was handed a URL and instructed to read it. That
        supplies the source. It says nothing about whether any model would reach
        the page unprompted. SIREN scopes itself the same way, stating that
        whether an edit &ldquo;survives retrieval, reranking, filtering, or
        transformation in a live server-side web-search pipeline is outside this
        evaluation&rdquo; <Ref n="1" />.
      </P>
      <P>
        Writing facts in visible prose is therefore necessary but not sufficient.
        On a separate test, nine buyer-intent prompts describing this same
        artwork in detail, including the mosque by name, returned the author&apos;s
        site zero times across five models, despite every one of those facts
        already being present in visible body text on the live product page.
      </P>
      <P>
        Further limitations: four valid models is a small sample; two models
        referenced content from the first page while reading the second, which
        suggests session carryover, though both explicitly distinguished what the
        page itself contained; one model supplemented with live web search rather
        than reading only the supplied page; and facts differ in intrinsic
        salience, which the rotation controls for but does not eliminate.
      </P>

      <H2>{SECTIONS.implications}</H2>
      <P>
        If a fact matters and it lives only in structured data, treat it as
        absent. Put every load-bearing claim in prose a person could read. Meta
        tags are worth setting correctly, but only one of five assistants tested
        here read them, so they should not carry anything essential on their own.
      </P>
      <P>
        Audit what your framework injects site-wide. A global keywords array
        written for one part of a business will appear on every page of it.
      </P>
      <P>
        And do not mistake this result for a discoverability fix. It tells you
        what survives once a model is already looking at your page. Getting it to
        look is a different and harder problem.
      </P>

      <H3>{SECTIONS.aiUse}</H3>
      <P>
        The assistants tested are the subject of the study. The author used
        Claude Code to help draft and edit parts of the text; the author checked
        the reported results and takes full responsibility for the content.
      </P>

      <H2>{SECTIONS.references}</H2>
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed">
        <li>
          E. Caville, S. Kayser, S. Layeghy, B. Sung, S. Dolnicar and M.
          Portmann. &ldquo;SIREN (Luring LLMs onto the Rocks): PAIR-Driven
          Preference Manipulation in Web-RAG Recommenders.&rdquo;
          arXiv:2607.21951, version 2, 21 August 2026.{" "}
          <Doi doi="10.48550/arXiv.2607.21951" />.
        </li>
        <li>
          Anthropic. &ldquo;Web fetch tool.&rdquo; Claude Platform
          documentation.{" "}
          <A href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool" />
        </li>
        <li>
          Schema.org. Shared vocabulary for structured data on the web.{" "}
          <A href="https://schema.org/" />
        </li>
        <li>
          G. Kellogg, P.-A. Champin and D. Longley. &ldquo;JSON-LD 1.1: A
          JSON-based Serialization for Linked Data.&rdquo; W3C Recommendation, 16
          July 2020.{" "}
          <A href="https://www.w3.org/TR/2020/REC-json-ld11-20200716/" />
        </li>
        <li>
          &ldquo;The Open Graph protocol.&rdquo; <A href="https://ogp.me/" />
        </li>
        <li>
          P. Aggarwal, V. Murahari, T. Rajpurohit, A. Kalyan, K. Narasimhan and
          A. Deshpande. &ldquo;GEO: Generative Engine Optimization.&rdquo; In
          Proceedings of the 30th ACM SIGKDD Conference on Knowledge Discovery
          and Data Mining (KDD &rsquo;24), pages 5&ndash;16, 2024.{" "}
          <Doi doi="10.1145/3637528.3671900" />.
        </li>
        <li>
          T. Zhang, H. Triedman and V. Shmatikov. &ldquo;Deep-Research Agents Can
          Be Poisoned via User-Generated Content.&rdquo; arXiv:2605.24245, 2026.{" "}
          <Doi doi="10.48550/arXiv.2605.24245" />.
        </li>
        <li>
          P. Zhu, L. Li, L. Yang, S. Su and J. Shao. &ldquo;Is Deep Research
          Reliable? Misleading Knowledge Induces False Conclusions.&rdquo;
          arXiv:2607.20891, 2026. <Doi doi="10.48550/arXiv.2607.20891" />.
        </li>
      </ol>
      <CiteThis paper={PAPER} />
    </main>
  );
}
