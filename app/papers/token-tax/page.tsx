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

const PAPER = PAPERS["token-tax"];

// Link-preview text, shared by the Open Graph and X/Twitter cards.
const SHARE_TITLE = "The Token Tax: measuring the ceiling on read-gating";
const SHARE_DESCRIPTION =
  "Cache reads are over 99.99% of uncached input plus cache reads in all four repositories measured, and 95.0% and 98.5% where cache writes could be counted. The best case for a read gate is under a third of one percent of input tokens, and one gate-induced round trip costs 6.2x the read it prevented.";

export const metadata: Metadata = {
  title: "The Token Tax: measuring the ceiling on read-gating | Multimode AI",
  description:
    "A Claude Code plugin reported about 90% savings on bulk file reads; a JetBrains benchmark of a comparable tool measured median cost rising 7.6% at low reasoning effort. Across four repositories, the most a read gate could have saved is 0.022% to 0.319% of input tokens.",
  openGraph: {
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    url: "https://multimodeai.com/papers/token-tax",
    type: "article",
  },
  // Set here so the site-wide card title (which carries an em dash) is not inherited.
  twitter: {
    card: "summary",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
  // Set here so the site-wide keywords (written for another product) are not inherited.
  keywords: [
    "LLM agents",
    "coding agents",
    "Claude Code",
    "prompt caching",
    "token cost",
    "read gating",
  ],
  other: citationMeta(PAPER),
};

// The PDF is built separately from papers/token-tax/main.tex; a change to the
// text, tables or references belongs in both.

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
const Table = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-6 overflow-x-auto">
    <table className="w-full border-collapse">{children}</table>
  </div>
);
const Caption = ({ children }: { children: React.ReactNode }) => (
  <p id={anchorId(textOf(children))} className="mt-6 text-sm leading-relaxed">
    {children} <Anchor label={textOf(children)} what="table" />
  </p>
);
// Code in running text: plain monospace, no background.
const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="text-[0.9em]">{children}</code>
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

// Every section heading on this page. The headings below and the contents
// list both take their labels from here.
const SECTIONS = {
  motivation: "1. Motivation",
  relatedWork: "2. Related work",
  method: "3. Method",
  instruments: "3.1 Instruments",
  corpus: "3.2 Corpus",
  ceilingMetric: "3.3 The ceiling metric",
  pricing: "3.4 Pricing",
  results: "4. Results",
  gatingShare: "4.1 Read gating is a small share of reads",
  cacheReads: "4.2 Cache reads dominate input tokens",
  tokensAndDollars: "4.3 Tokens and dollars are differently distributed",
  ceiling: "4.4 The ceiling",
  enforcement: "4.5 The cost of enforcement",
  costDriver: "4.6 The dominant cost driver",
  errors: "A. Measurement pitfalls",
  lineCounting: "A.1 Binary line-counting",
  persistence: "A.2 Unbounded persistence",
  hookOutput: "A.3 Unvalidated hook output",
  observeMode: "A.4 Silent observe mode",
  permissionWidening: "A.5 Permission widening",
  discussion: "5. Discussion",
  twoNumbers: "5.1 The two numbers measure different things",
  smallTarget: "5.2 Why the target is small",
  limitations: "6. Limitations",
  reproduction: "7. Reproduction",
  aiUse: "Use of AI tools",
  references: "References",
} as const;

// The contents list, in page order.
const CONTENTS = contentsFrom([
  SECTIONS.motivation,
  SECTIONS.relatedWork,
  SECTIONS.method,
  [SECTIONS.instruments],
  [SECTIONS.corpus],
  [SECTIONS.ceilingMetric],
  [SECTIONS.pricing],
  SECTIONS.results,
  [SECTIONS.gatingShare],
  [SECTIONS.cacheReads],
  [SECTIONS.tokensAndDollars],
  [SECTIONS.ceiling],
  [SECTIONS.enforcement],
  [SECTIONS.costDriver],
  SECTIONS.discussion,
  [SECTIONS.twoNumbers],
  [SECTIONS.smallTarget],
  SECTIONS.limitations,
  SECTIONS.reproduction,
  [SECTIONS.aiUse],
  SECTIONS.references,
  SECTIONS.errors,
  [SECTIONS.lineCounting],
  [SECTIONS.persistence],
  [SECTIONS.hookOutput],
  [SECTIONS.observeMode],
  [SECTIONS.permissionWidening],
]);

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <SiteLink />
      <p className="text-sm italic opacity-70">Technical note</p>
      <h1 className="mt-2 text-3xl font-semibold leading-tight">
        The Token Tax: measuring the ceiling on read-gating in agentic coding
        sessions
      </h1>
      <p className="mt-3 text-sm opacity-70">
        Hud Wahab · Multimode AI · 15 September 2026
      </p>
      <PaperLinks paper={PAPER} />

      <H2>Abstract</H2>
      <P>
        Token-reduction tools for coding agents are usually judged by their own counters. A Claude Code plugin from Spotify reports mean savings of about 90% on bulk file reads, which it blocks and hands to a cheaper model. In an independent JetBrains benchmark of a comparable add-on, <Code>rtk</Code>, the tool&rsquo;s own counter reported 96.2 million tokens saved while the median cost per task rose 7.6% at low reasoning effort, with no change at high effort. We measure how much read-gating could save on four repositories, using a clean-room size gate and a reporter that reads Claude Code&rsquo;s session transcripts.
      </P>
      <P>
        Reads a gate would intercept are 2.8&ndash;7.7% of all reads. Cache reads, the earlier conversation re-sent on every turn, are over 99.99% of input tokens in all four repositories when input is counted as uncached input plus cache reads. Counting cache writes as well, they are 95.0% on mm-cli and 98.5% on bayanlab; that figure could not be recovered for the other two repositories. We define a <em>ceiling</em>: an upper bound on what a gate could have saved in sessions that already ran, computed under assumptions that favour the gate. The ceiling is 0.022%&ndash;0.319% of all input tokens.
      </P>
      <P>
        A single gate-induced round trip costs 6.2 times the saving from the read it prevents. The main cost driver is conversation length: a query costs $0.07 in a fresh session and $0.43 in an established one (6.6x), and the increase levels off once context compaction begins.
      </P>
      <P>
        Self-reported savings counters and billed cost measure different quantities, so the two can disagree while both are accurate. The tooling is released under the MIT licence at <a className="underline" href="https://github.com/multimodeai/token-tax-kit">github.com/multimodeai/token-tax-kit</a>.
      </P>

      <PaperContents items={CONTENTS} />

      <H2>{SECTIONS.motivation}</H2>
      <P>
        Token-reduction tooling for agentic coding assistants is typically
        evaluated by the tool&rsquo;s own counter: the tool estimates the tokens
        that <em>would have been</em> consumed absent its intervention, and
        reports the difference as savings.
      </P>
      <P>
        This is a counterfactual about a session that did not occur. The tool
        both generates the hypothesis and scores it. Where such figures have
        been checked against billed cost by independent parties, they have
        diverged: in the JetBrains case, in sign as well as magnitude{" "}
        <Ref n="2" />.
      </P>
      <P>
        This paper asks a narrower and checkable question: for a size gate on
        file reads, what is the maximum possible saving, measured from sessions
        that actually happened?
      </P>

      <H2>{SECTIONS.relatedWork}</H2>
      <P>
        The savings figure that prompted this note comes from a description of
        a Claude Code plugin that blocks whole-file reads above a line threshold
        (350 lines by default) and hands them to a cheaper model; its author
        reports mean bulk-read savings of about 90% <Ref n="1" />. JetBrains ran
        a paired benchmark of a comparable add-on, <Code>rtk</Code>, which
        compresses shell output, and measured cost per task rising by a median
        7.6% at low reasoning effort and no change at high effort, while{" "}
        <Code>rtk</Code>&rsquo;s own counter reported 96.2 million tokens saved
        over the same trials <Ref n="2" />.
      </P>
      <P>
        Weinberger and Hozez compared three token-reduction approaches with
        unmodified Claude Code on controlled coding tasks. The strongest cut
        delivered tool-output tokens by 38.4% and raised billed cost by 6.8%,
        and prompt-cache creation and reads made up most of the input-side cost{" "}
        <Ref n="3" />. Kumar and Pandey, in work that appeared after the first
        version of this note, analysed 600 public coding-agent trajectories:
        98.6% of input tokens were served from a prefix cache, and turn count
        explained 84% of the variance in log trajectory cost against 4% for mean
        observation size <Ref n="4" />. Production traces from GitHub Copilot
        show cache hit rates averaging 90% within a turn and 52% across turn
        boundaries, with nearly one model call per tool execution <Ref n="5" />.
      </P>
      <P>
        That the interface an agent works through changes how it behaves was
        shown for software-engineering agents by SWE-agent <Ref n="6" />. A
        later study by the present author, on tools for reading GitHub, found
        cost following the number of round trips far more than the size of each
        tool output <Ref n="7" />.
      </P>

      <H2>{SECTIONS.method}</H2>

      <H3>{SECTIONS.instruments}</H3>
      <P>
        The size gate (<Code>hooks/size-gate.sh</Code>) is a Claude Code{" "}
        <Code>PreToolUse</Code> hook <Ref n="8" /> on the <Code>Read</Code>{" "}
        tool. Clean-room reimplementation from described behaviour; no vendor
        source was consulted. In <Code>observe</Code> mode it logs what it would
        have intercepted and allows the read; in <Code>enforce</Code> mode it
        denies the read and instructs a targeted re-read. It never gates reads
        that already carry <Code>offset</Code>/<Code>limit</Code>, missing
        files, files at or under threshold, or binary files.
      </P>
      <P>
        The reporter (<Code>bin/token-tax</Code>) is written in Node, with zero
        dependencies. It parses Claude Code&rsquo;s own session transcripts,
        summing <Code>message.usage</Code> fields per assistant turn and
        classifying every <Code>Read</Code> tool call. By design it emits no
        savings figure; the critique motivating this work applies to our tooling
        as well.
      </P>

      <H3>{SECTIONS.corpus}</H3>
      <P>
        Four repositories in active use, chosen for the variety of their stacks and without regard to results. Two are public and independently reproducible; two are shown but not re-runnable, and are reported in a separate trust tier for that reason (Table 1).
      </P>
      <Caption>Table 1. Corpus.</Caption>
      <Table>
        <thead>
          <tr>
            <Th>Repo</Th>
            <Th>Stack</Th>
            <Th>Sessions</Th>
            <Th>Public</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>mm-cli</Td>
            <Td>TypeScript CLI</Td>
            <Td>8</Td>
            <Td>yes</Td>
          </tr>
          <tr>
            <Td>prowasl</Td>
            <Td>Supabase edge functions + Node/TS</Td>
            <Td>2</Td>
            <Td>no</Td>
          </tr>
          <tr>
            <Td>bayanlab</Td>
            <Td>Python</Td>
            <Td>1</Td>
            <Td>no</Td>
          </tr>
          <tr>
            <Td>kaya-editor</Td>
            <Td>JS/TS editor</Td>
            <Td>1</Td>
            <Td>yes</Td>
          </tr>
        </tbody>
      </Table>
      <P>
        The transcripts were read with the reporter on 13 and 14 September
        2026. Three of the twelve session transcripts are still on the
        measurement machine; the other nine are not (Section 6). The three that
        remain record these dates, Claude Code versions and models:
      </P>
      <ul className="mt-4 list-disc space-y-1 pl-6 leading-relaxed">
        <li>
          bayanlab, its only session: 11 and 12 September 2026; Claude Code
          2.1.268; Claude Opus 5 and Claude Sonnet 5.
        </li>
        <li>
          prowasl, one of its two sessions: 11 and 12 September 2026; Claude
          Code 2.1.268; Claude Opus 5.
        </li>
        <li>
          mm-cli, one of its eight sessions: 13 April to 11 September 2026;
          Claude Code 2.1.101 to 2.1.247; Claude Opus 4.7, 4.8 and 5 and Claude
          Sonnet 4.6 and 5.
        </li>
      </ul>
      <P>
        Table 2 gives the read and token counts per repository. The mm-cli row
        is the reporter&rsquo;s first run, on 13 September 2026, saved in the
        kit&rsquo;s README <Ref n="11" />. The bayanlab row was recovered for
        this version by re-reading its surviving transcript with the released
        reporter, using only records dated before 14 September 2026. It
        reproduces the bayanlab figures in Tables 3 and 4 except the
        counted-once ceiling, which comes out at 0.0031% against 0.0030%; the
        reporter sizes each file as it is on disk when run, not as it was when
        read.
      </P>
      <Caption>
        Table 2. Read and token counts per repository, from the session
        transcripts. The prowasl and kaya-editor counts cannot be recovered
        (Section 6).
      </Caption>
      <Table>
        <thead>
          <tr>
            <Th>{""}</Th>
            <th colSpan={3} className="border-b px-3 py-2 text-center text-sm font-semibold">
              Reads
            </th>
            <th colSpan={4} className="border-b px-3 py-2 text-center text-sm font-semibold">
              Tokens
            </th>
          </tr>
          <tr>
            <Th>Repo</Th>
            <Th>Total</Th>
            <Th>Targeted</Th>
            <Th>Gate-eligible</Th>
            <Th>Input</Th>
            <Th>Cache write</Th>
            <Th>Cache read</Th>
            <Th>Output</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>mm-cli</Td>
            <Td>1,233</Td>
            <Td>513</Td>
            <Td>34</Td>
            <Td>778,966</Td>
            <Td>471,135,432</Td>
            <Td>9,009,476,992</Td>
            <Td>31,580,608</Td>
          </tr>
          <tr>
            <Td>prowasl</Td>
            <td colSpan={7} className="border-b px-3 py-2 text-center text-sm align-top">
              not recoverable
            </td>
          </tr>
          <tr>
            <Td>bayanlab</Td>
            <Td>46</Td>
            <Td>28</Td>
            <Td>2</Td>
            <Td>2,092</Td>
            <Td>6,652,560</Td>
            <Td>447,472,880</Td>
            <Td>900,918</Td>
          </tr>
          <tr>
            <Td>kaya-editor</Td>
            <td colSpan={7} className="border-b px-3 py-2 text-center text-sm align-top">
              not recoverable
            </td>
          </tr>
        </tbody>
      </Table>

      <H3>{SECTIONS.ceilingMetric}</H3>
      <P>
        For each read the gate would have intercepted we compute two bounds. <em>Counted once</em> is the file&rsquo;s token cost charged one time, estimated at 4 characters per token; this under-counts, because content read into a session persists and is re-sent on subsequent turns. <em>Counted every re-read</em> adds a cache read of those tokens on every subsequent turn the file is plausibly still in context. The second is the most favourable case for the gate that the data allow.
      </P>
      <P>
        Two bounds keep it defensible: accumulation stops at a context reset (a
        turn whose cache-read volume falls below half the preceding turn&rsquo;s,
        indicating compaction), and stops if cached context is smaller than the
        file, since the file cannot reside in a context smaller than itself.
      </P>
      <P>
        Both bounds assume the gate is free: that it makes no wrong refusals and causes no extra reads or turns. This is false in practice; we assume it so that the result is an upper bound.
      </P>

      <H3>{SECTIONS.pricing}</H3>
      <P>
        Published list prices for Claude Opus 5 ($5/M input, $25/M output),
        verified 12 September 2026 <Ref n="9" />. Cache reads bill at 10% of
        input (verified) <Ref n="10" />. The cache-<em>write</em> multiplier was
        not independently verified and is exposed as a tunable parameter
        (default 1.25) rather than embedded as a constant. Models without
        verified published rates report token counts and no dollar figures.
      </P>

      <H2>{SECTIONS.results}</H2>

      <H3>{SECTIONS.gatingShare}</H3>
      <P>
        On mm-cli the gate would intercept 34 of 1,233 reads (2.8%). Of the
        remainder, 513 were already targeted reads carrying{" "}
        <Code>offset</Code>/<Code>limit</Code>, which a gate ignores by design.
      </P>

      <H3>{SECTIONS.cacheReads}</H3>
      <Caption>
        Table 3. Gate-eligible reads and the cache-read share of input tokens,
        per repository. With cache writes left out, the share is cache reads
        over uncached input plus cache reads; with cache writes counted, it is
        cache reads over uncached input, cache writes and cache reads. The
        second needs the totals in Table 2, which exist for mm-cli and bayanlab
        only.
      </Caption>
      <Table>
        <thead>
          <tr>
            <Th>{""}</Th>
            <Th>{""}</Th>
            <th colSpan={2} className="border-b px-3 py-2 text-center text-sm font-semibold">
              Cache-read share of input tokens
            </th>
          </tr>
          <tr>
            <Th>Repo</Th>
            <Th>Gate-eligible reads</Th>
            <Th>Cache writes left out</Th>
            <Th>Cache writes counted</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>mm-cli</Td>
            <Td>2.8%</Td>
            <Td>99.991%</Td>
            <Td>95.0%</Td>
          </tr>
          <tr>
            <Td>prowasl</Td>
            <Td>5.6%</Td>
            <Td>99.996%</Td>
            <Td>not recoverable</Td>
          </tr>
          <tr>
            <Td>bayanlab</Td>
            <Td>4.3%</Td>
            <Td>100.000%</Td>
            <Td>98.5%</Td>
          </tr>
          <tr>
            <Td>kaya-editor</Td>
            <Td>7.7%</Td>
            <Td>99.999%</Td>
            <Td>not recoverable</Td>
          </tr>
        </tbody>
      </Table>
      <P>
        The gate-eligible proportion varies by a factor of roughly 2.7 across repositories (Table 3). With cache writes left out, the cache-read share does not vary meaningfully: a single-session repository is indistinguishable from an eight-session repository to four decimal places. With cache writes counted, the share is 95.0% on mm-cli, with eight sessions, and 98.5% on bayanlab, with one. We had expected low-history repositories to re-send materially less, but on both measures bayanlab re-sends at least as large a share as mm-cli.
      </P>

      <H3>{SECTIONS.tokensAndDollars}</H3>
      <P>
        On mm-cli (Table 2), cache reads are 94.7% of all tokens but 54.7% of cost; output tokens are 0.33% of tokens but 9.6% of cost. These cost shares price every token in Table 2 at the Claude Opus 5 rates of Section 3.4, with cache writes at 1.25 times input; the reporter itself prices only Claude Opus 5 turns, and the mm-cli sessions also used other models (Section 3.2). Token shares alone are therefore a poor guide to cost.
      </P>

      <H3>{SECTIONS.ceiling}</H3>
      <Caption>
        Table 4. The ceiling: the most a free read gate could have saved, as a
        share of all input tokens (uncached input, cache writes and cache reads;
        output is left out, as the reporter computes it).
      </Caption>
      <Table>
        <thead>
          <tr>
            <Th>Repo</Th>
            <Th>Counted once</Th>
            <Th>Counted every re-read</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>mm-cli</Td>
            <Td>0.0032%</Td>
            <Td>0.028%</Td>
          </tr>
          <tr>
            <Td>prowasl</Td>
            <Td>0.0094%</Td>
            <Td>0.059%</Td>
          </tr>
          <tr>
            <Td>bayanlab</Td>
            <Td>0.0030%</Td>
            <Td>0.022%</Td>
          </tr>
          <tr>
            <Td>kaya-editor</Td>
            <Td>0.0206%</Td>
            <Td>0.319%</Td>
          </tr>
        </tbody>
      </Table>
      <P>
        Even the bound constructed to favour the gate does not exceed one third
        of one percent in any repository (Table 4).
      </P>
      <P>
        Loosening the threshold from 350 to 100 lines on mm-cli raises
        intercepted reads from 35 to 178 (5.1x) and the ceiling from 0.028% to
        0.069% (2.5x). The conclusion is insensitive to the threshold across
        this range.
      </P>

      <H3>{SECTIONS.enforcement}</H3>
      <P>
        With the gate in <Code>enforce</Code> mode a denied read is recoverable: the model reissues a targeted read. In the observed recovery, from transcripts, one denied full read was followed by two ranged reads, so three round trips were spent on a file requested once, and the whole file was still read in the end.
      </P>
      <Caption>
        Table 5. The cost of one gate-induced round trip against the saving from
        the read it blocked (mm-cli).
      </Caption>
      <Table>
        <thead>
          <tr>
            <Th>Quantity</Th>
            <Th>Value</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>Mean context re-sent per turn (mm-cli)</Td>
            <Td>472,617 tokens</Td>
          </tr>
          <tr>
            <Td>Mean model output per turn</Td>
            <Td>1,630 tokens</Td>
          </tr>
          <tr>
            <Td>Mean intercepted file</Td>
            <Td>8,885 tokens</Td>
          </tr>
          <tr>
            <Td>Saving from blocking one file</Td>
            <Td>$0.0444</Td>
          </tr>
          <tr>
            <Td>Cost of one additional round trip</Td>
            <Td>$0.2771</Td>
          </tr>
          <tr>
            <Td>Ratio</Td>
            <Td>6.2x against</Td>
          </tr>
        </tbody>
      </Table>
      <P>
        This is a sufficient mechanism for an independently measured cost{" "}
        <em>increase</em>, without requiring the savings counter to be wrong
        about what it counts.
      </P>

      <H3>{SECTIONS.costDriver}</H3>
      <Caption>Table 6. Mean cost per query by position in the session.</Caption>
      <Table>
        <thead>
          <tr>
            <Th>Position in session</Th>
            <Th>Mean cost per query</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>Fresh (first 10 turns)</Td>
            <Td>$0.0653</Td>
          </tr>
          <tr>
            <Td>Established</Td>
            <Td>$0.4299</Td>
          </tr>
          <tr>
            <Td>Ratio</Td>
            <Td>6.6x</Td>
          </tr>
        </tbody>
      </Table>
      <P>
        This effect does not compound indefinitely. Cost per query in the final
        fifth of a session is only 1.1x the first fifth; compaction bounds
        context growth. The increase is front-loaded and then plateaus. We flag this because we had first assumed that per-query cost keeps rising as a session grows, and the data show that it does not.
      </P>

      <H2>{SECTIONS.discussion}</H2>
      <H3>{SECTIONS.twoNumbers}</H3>
      <P>
        A savings counter measures tokens not transmitted under an assumed
        counterfactual. An invoice measures tokens actually billed. These
        coincide only when the intervention has no second-order effects.
        Read-gating has a large one: denial induces additional turns, and each
        turn re-transmits the full conversation. Reported token savings and
        observed cost increase are therefore both consistent and both correct.
      </P>
      <H3>{SECTIONS.smallTarget}</H3>
      <P>
        Input tokens in agentic sessions are dominated by re-transmission of
        accumulated conversation: cache reads are over 99.99% of uncached input
        plus cache reads in every repository measured, and 95.0% (mm-cli) and
        98.5% (bayanlab) once cache writes are counted. File reads are a minor
        and non-recurring contributor. An intervention confined to file reads
        addresses under 0.32% of input tokens in the best case.
      </P>

      <H2>{SECTIONS.limitations}</H2>
      <P>
        These results leave the published savings figure standing. Delegating a
        large read to a cheaper model plausibly does avoid most of those tokens;
        that claim may be accurate for the workload on which it was measured.
        What we measured is a different question: how often that arises on
        these machines, and how much of the bill it could touch.
      </P>
      <P>
        They also do not support a general claim about gating. The data come from four repositories on a single machine, all run with Claude Code and priced at one set of rates, in sessions read on 13 and 14 September 2026. Two of the four repositories are independently checkable and two are not. File token counts are estimates at 4 characters per token, and the cache-write multiplier is an assumption that was not checked against a published rate.
      </P>
      <P>
        Not every count behind the tables can be traced to a record. Nine of the
        twelve session transcripts are no longer on the measurement machine:
        seven of mm-cli&rsquo;s eight, one of prowasl&rsquo;s two and
        kaya-editor&rsquo;s only session. The prowasl session that remains made
        no <Code>Read</Code> calls before 14 September 2026, so every read
        behind prowasl&rsquo;s figures was in the missing one. The read and
        token totals for prowasl and kaya-editor, and the dates, Claude Code
        versions and models of the nine missing sessions, are therefore not
        reported, and the cache-read share with cache writes counted is given
        for mm-cli and bayanlab only.
      </P>
      <P>
        Some mm-cli figures differ from Table 2. The first version of this note
        gave cache reads as about 96% of tokens and 63% of cost, and output as
        about 0.22% of tokens and 7.25% of cost; those values do not follow from
        Table 2, and the run behind them is not available. Section 4.3 now gives
        the values recomputed from Table 2: 94.7%, 54.7%, 0.33% and 9.6%. The
        first version also gave the cache-read share only with cache writes left
        out, as over 99.99%; with them counted it is 95.0% on mm-cli and 98.5%
        on bayanlab. The ceiling and the threshold comparison in Section 4.4
        come from a run that counted 35 gate-eligible reads at 350 lines, one
        more than Table 2, and that run&rsquo;s totals are not available. The
        per-turn means in Table 5 do not match Table 2 either: the cache reads
        in Table 2 divided by the mean context give 19,063 turns, while its
        output divided by the mean output gives 19,375, about 1.6% more.
      </P>
      <P>
        Whether carrying conversation history is <em>worth</em> 6.6x per query depends on the work being done, which this note does not assess.
      </P>

      <H2>{SECTIONS.reproduction}</H2>
      <P>
        The public repositories in our corpus are{" "}
        <Code>multimodeai/mm-cli</Code> and <Code>multimodeai/kaya-editor</Code>.
        Results on those are directly checkable with the released tooling{" "}
        <Ref n="11" />:
      </P>
      <pre className="mt-6 overflow-x-auto whitespace-pre-wrap break-words rounded bg-black/5 p-4 text-sm">
        {`git clone https://github.com/multimodeai/token-tax-kit
cd token-tax-kit
chmod +x hooks/size-gate.sh bin/token-tax

./bin/token-tax report  --project /path/to/your/repo
./bin/token-tax ceiling --project /path/to/your/repo

# real before/after:
./bin/token-tax snapshot before.json
#   ... enable the gate, do comparable work ...
./bin/token-tax snapshot after.json
./bin/token-tax compare before.json after.json`}
      </pre>
      <P>
        <Code>compare</Code> reports change in turn count alongside change in
        tokens. A token reduction accompanied by a turn increase is the failure
        mode this paper describes.
      </P>
      <P>
        The tooling is MIT licensed. Counter-examples are especially useful, above all repositories where the ceiling is materially higher, because four repositories is a small sample.
      </P>

      <H3>{SECTIONS.aiUse}</H3>
      <P>
        The sessions measured are the author&rsquo;s own Claude Code sessions. Claude, used through Claude Code, also ran the measurements, analysed the data and drafted the text. The author reviewed and edited the text and checked the reported numbers against the records that survive; nine of the twelve session transcripts are no longer available, as the Limitations section states.
      </P>

      <H2>{SECTIONS.references}</H2>
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed">
        <li>
          D. Mazmanov. &ldquo;Portal by Spotify cut my Claude Code token usage
          by 90%.&rdquo; Spotify Engineering blog, 3 September 2026.{" "}
          <A href="https://engineering.atspotify.com/2026/9/portal-by-spotify-cut-my-claude-code-token-usage-by-90" />
        </li>
        <li>
          D. Shiryaev. &ldquo;Does &lsquo;rtk&rsquo; skill really cut agent
          tokens by 60&ndash;90%? We tested it.&rdquo; JetBrains AI Blog, 20
          July 2026.{" "}
          <A href="https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/" />
        </li>
        <li>
          S. Weinberger and A. Hozez. &ldquo;Token Reduction Is Not Cost
          Reduction.&rdquo; arXiv:2607.12161, 2026.{" "}
          <Doi doi="10.48550/arXiv.2607.12161" />.
        </li>
        <li>
          P. Kumar and R. K. Pandey. &ldquo;TurnCost: Turns, Not Observations:
          Cache-Aware Loop Engineering for Coding Agents.&rdquo; In Proceedings
          of the 1st International Workshop on PromptOps and Vibe Coding, pages
          33&ndash;40, 2026. <Doi doi="10.1145/3843779.3844635" />.
          arXiv:2610.15093.
        </li>
        <li>
          B. Liu, H. Qiu, &Iacute;. Goiri, R. Fonseca, R. Bianchini and E.
          Choukse. &ldquo;Agentic Coding in the Wild: Characterizing GitHub
          Copilot Traces at Production Scale.&rdquo; arXiv:2608.00101, 2026.{" "}
          <Doi doi="10.48550/arXiv.2608.00101" />.
        </li>
        <li>
          J. Yang, C. E. Jimenez, A. Wettig, K. Lieret, S. Yao, K. Narasimhan
          and O. Press. &ldquo;SWE-agent: Agent-Computer Interfaces Enable
          Automated Software Engineering.&rdquo; In Advances in Neural
          Information Processing Systems 37 (NeurIPS 2024), pages
          50528&ndash;50652, 2024. <Doi doi="10.52202/079017-1601" />.
          arXiv:2405.15793.
        </li>
        <li>
          H. Wahab. &ldquo;Plain gh Is Hard to Beat: What It Costs an AI Agent
          to Read GitHub Through gh, gh-axi, GitHub&rsquo;s MCP Server and a
          Drop-in Replacement.&rdquo; Preprint, Multimode AI, LLC, 2026.{" "}
          <Doi doi="10.5281/zenodo.24634662" />.
        </li>
        <li>
          Anthropic. &ldquo;Hooks reference.&rdquo; Claude Code documentation.{" "}
          <A href="https://code.claude.com/docs/en/hooks" />
        </li>
        <li>
          Anthropic. &ldquo;Pricing.&rdquo; Claude Platform documentation (prices
          used here were checked on 12 September 2026).{" "}
          <A href="https://platform.claude.com/docs/en/about-claude/pricing" />
        </li>
        <li>
          Anthropic. &ldquo;Prompt caching.&rdquo; Claude Platform
          documentation.{" "}
          <A href="https://platform.claude.com/docs/en/build-with-claude/prompt-caching" />
        </li>
        <li>
          H. Wahab. &ldquo;token-tax-kit: a read-size gate and transcript
          reporter for Claude Code.&rdquo; Software, MIT licence, 2026.{" "}
          <A href="https://github.com/multimodeai/token-tax-kit" />
        </li>
      </ol>
      <H2>{SECTIONS.errors}</H2>
      <P>
        These errors were found and corrected during the work. They are reported here because each one changed a reported figure or the behaviour of the instruments.
      </P>
      <H3>{SECTIONS.lineCounting}</H3>
      <P>
        An early reporter counted newline <em>bytes</em> in binary files, reporting the five largest intercept candidates as four photographs and a PDF. Corrected via <Code>file --mime-encoding</Code>; the count fell from 98 to 34. A first attempt using a NUL-byte grep returned inverted results on macOS.
      </P>
      <H3>{SECTIONS.persistence}</H3>
      <P>
        The first &ldquo;counted every re-read&rdquo; implementation assumed a
        read file remains in context for the remainder of the session, producing
        $722, 47% of billed cost. This ignores compaction. Bounding at context
        resets yielded $13.56, a 53x correction that went against our working
        hypothesis at the time, that re-reading files was a large cost, and that
        supports the finding that the ceiling is small.
      </P>
      <H3>{SECTIONS.hookOutput}</H3>
      <P>
        The gate initially emitted <Code>{`{"decision":"block",...}`}</Code>, verified by piping JSON to the script by hand. Claude Code rejects that schema; the correct form wraps <Code>permissionDecision</Code> in <Code>hookSpecificOutput</Code>. The rejected hook failed open, so reads proceeded. Testing the script on its own had not shown that Claude Code would reject its output.
      </P>
      <H3>{SECTIONS.observeMode}</H3>
      <P>
        Observe mode logged and allowed with no session-visible output, making
        correct operation indistinguishable from a failed hook. It now emits a
        message on every would-be interception.
      </P>
      <H3>{SECTIONS.permissionWidening}</H3>
      <P>
        The gate&rsquo;s allow path initially emitted{" "}
        <Code>permissionDecision: &quot;allow&quot;</Code>, which does not mean
        &ldquo;do not block&rdquo;; it auto-approves, bypassing the permission
        prompt the user would otherwise receive. The allow path now exits without output, since a measurement instrument must not widen permissions as a side effect of observation.
      </P>

      <CiteThis paper={PAPER} />
    </main>
  );
}
