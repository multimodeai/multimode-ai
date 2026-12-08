import type { Metadata } from "next";

const SHARE_TITLE = "Ground Truth: is that Quran verse or hadith real?";
const SHARE_DESCRIPTION =
  "A free browser extension for Chrome and Firefox. When an AI chatbot quotes the Quran or a hadith, it checks the reference and puts a mark next to it. Hadith are checked on Sunnah.com.";
const SHARE_IMAGE = "/guides/ground-truth/01-can-correct-match.png";

export const metadata: Metadata = {
  title: "Ground Truth: check an AI's Quran and hadith citations | Multimode AI",
  description: SHARE_DESCRIPTION,
  openGraph: {
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    url: "https://multimodeai.com/guides/ground-truth",
    type: "article",
    images: [{ url: SHARE_IMAGE, width: 1584, height: 682 }],
  },
  // Set here so the site-wide card title (which carries an em dash) is not inherited.
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

const CHROME_URL =
  "https://chromewebstore.google.com/detail/ground-truth/dfbjdoiolknmobgaklkhcnbimipdjlof";
const FIREFOX_URL = "https://addons.mozilla.org/en-US/firefox/addon/ground-truth/";
const GITHUB_URL = "https://github.com/multimodeai/ground-truth";
const NPM_URL = "https://www.npmjs.com/package/@hududed/ground-truth-mcp";
const PRIVACY_URL = "https://github.com/multimodeai/ground-truth/blob/main/PRIVACY.md";

const IMG = "/guides/ground-truth";

function Shot({
  src,
  width,
  height,
  alt,
  caption,
  narrow = false,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <figure className={`mt-8 m-0 ${narrow ? "max-w-sm" : "max-w-3xl"}`}>
      {/* Opens the full-size picture: on a phone the text inside is small. */}
      <a
        href={`${IMG}/${src}`}
        className={`block overflow-hidden rounded-xl border border-charcoal/10 bg-white ${focusClass}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${IMG}/${src}`}
          width={width}
          height={height}
          alt={alt}
          loading="lazy"
          className="block w-full h-auto"
        />
      </a>
      <figcaption className="mt-3 text-sm leading-relaxed text-warm-gray">{caption}</figcaption>
    </figure>
  );
}

function Mark({ kind }: { kind: "ok" | "bad" | "look" }) {
  const style = {
    ok: "bg-[#3f6b4f] text-white",
    bad: "bg-[#a34a2f] text-white",
    look: "bg-[#7a7468] text-white",
  }[kind];
  const symbol = { ok: "✓", bad: "!", look: "?" }[kind];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-bold ${style}`}
    >
      {symbol}
    </span>
  );
}

// Keyboard focus ring in the page accent; browsers otherwise draw their own default.
const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-dark";
const linkClass = `text-sage-dark underline underline-offset-2 decoration-sage-dark/50 hover:decoration-sage-dark rounded-sm ${focusClass}`;
const codeClass = "text-sm bg-charcoal/5 rounded px-1.5 py-0.5 font-mono";

export default function GroundTruthGuide() {
  return (
    <main className="bg-cream text-charcoal selection:bg-sage/30">
      {/* hero */}
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-10">
        <a
          href="/guides"
          className={`text-sm text-warm-gray hover:text-sage-dark transition-colors rounded-sm ${focusClass}`}
        >
          ← Guides
        </a>
        <h1 className="mt-8 text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight text-balance">
          Sounds right. <span className="text-sage-dark italic">Is it real?</span>
        </h1>
        <p className="mt-4 text-sm text-warm-gray">Version 0.10.0 · about 5 minutes to read</p>
        <p className="mt-6 max-w-[33rem] text-lg leading-relaxed text-charcoal">
          Ground Truth is a free browser extension that checks the Quran verses and hadith an AI
          chatbot quotes to you, and puts a small mark next to each one so you can see whether the
          reference is real and the words match.
        </p>
        <p className="mt-4 max-w-[33rem] text-charcoal/80 leading-relaxed">
          A chatbot will quote &ldquo;Sahih Muslim 5027&rdquo; with full confidence, whether or not
          that hadith exists. Ground Truth looks it up for you, so you are not taking the
          chatbot&rsquo;s word for it. It is free, with the source code public on GitHub, and has
          no account or sign-up.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={CHROME_URL}
            className={`inline-block rounded-lg bg-sage-dark px-5 py-2.5 text-cream font-semibold hover:opacity-90 transition-opacity ${focusClass}`}
          >
            Add to Chrome
          </a>
          <a
            href={FIREFOX_URL}
            className={`inline-block rounded-lg border border-sage-dark px-5 py-2.5 text-sage-dark font-semibold hover:bg-sage-dark hover:text-cream transition-colors ${focusClass}`}
          >
            Add to Firefox
          </a>
        </div>
        <p className="mt-4 text-sm text-warm-gray">
          The Chrome version also works in Edge and Brave.
        </p>
      </section>

      {/* what is new */}
      <section className="mx-auto max-w-4xl px-6 py-14 border-t border-charcoal/10">
        <h2 className="text-3xl font-bold tracking-tight text-balance">
          New in 0.10.0: hadith checked on Sunnah.com
        </h2>
        <div className="mt-4 max-w-[33rem] space-y-4 text-charcoal/80 leading-relaxed">
          <p>
            Before version 0.10.0, Ground Truth could not tell whether a hadith number was real.
            Now, when a chatbot cites a hadith from one of the six books (Bukhari, Muslim, Abu Dawud,
            Tirmidhi, An-Nasa&rsquo;i, Ibn Majah), Ground Truth asks two questions:
          </p>
          <ol className="space-y-2 list-decimal pl-5 marker:font-semibold marker:text-sage-dark">
            <li>
              <span className="text-charcoal font-semibold">Does that number exist</span> in that
              collection on Sunnah.com?
            </li>
            <li>
              <span className="text-charcoal font-semibold">Are the quoted words in that hadith?</span>
            </li>
          </ol>
          <p>Every hadith result links to Sunnah.com, so you can read the hadith there yourself.</p>
        </div>

        <h3 className="mt-10 text-xl font-semibold text-charcoal">The three marks</h3>
        <ul className="mt-4 max-w-[33rem] space-y-4 text-charcoal/80 leading-relaxed">
          <li className="flex gap-3">
            <Mark kind="ok" />
            <span>
              <span className="text-charcoal font-semibold">Tick:</span> the reference exists, and
              any quoted words Ground Truth matched to that reference are in it.
            </span>
          </li>
          <li className="flex gap-3">
            <Mark kind="bad" />
            <span>
              <span className="text-charcoal font-semibold">Exclamation mark:</span> something is
              wrong. The hadith number does not exist in that collection, the quoted words are not
              in that hadith, or the Quran verse does not exist (&ldquo;Quran 2:290&rdquo;, when
              Al-Baqarah has 286 verses).
            </span>
          </li>
          <li className="flex gap-3">
            <Mark kind="look" />
            <span>
              <span className="text-charcoal font-semibold">Question mark:</span> worth a closer
              look. The words are close but not the same (often just a different English
              translation), or Ground Truth could not check this one.
            </span>
          </li>
        </ul>
        <p className="mt-4 max-w-[33rem] text-charcoal/80 leading-relaxed">
          Hover over or click a mark to see what was found, and the link to Sunnah.com.
        </p>

        <h3 className="mt-10 text-xl font-semibold text-charcoal">Grades only with a name</h3>
        <p className="mt-4 max-w-[33rem] text-charcoal/80 leading-relaxed">
          Ground Truth never grades a hadith itself. Where Sunnah.com lists a grade, it is shown
          with the name of the scholar or publisher who gave it, for example &ldquo;Grade
          (Darussalam)&rdquo;. For Bukhari and Muslim it says the grade comes from the collection
          itself.
        </p>

        <div className="mt-10 max-w-[33rem] rounded-lg border border-dashed border-charcoal/20 p-4 text-sm leading-relaxed text-warm-gray">
          <span className="font-semibold text-charcoal">About the pictures.</span> All the
          pictures on this page are examples made on a test page, using the extension&rsquo;s own
          marks and boxes and answers recorded from Sunnah.com. The &ldquo;AI answer&rdquo; text in
          them was written by us to show each case. Some of the quotes are made up on purpose, to
          show what a wrong one looks like. Tap or click a picture to see it full size.
        </div>

        <Shot
          src="01-can-correct-match.png"
          width={1584}
          height={682}
          alt="An AI answer quoting Sahih al-Bukhari 2017 about the Night of Qadr, with a green tick. The box says the wording matches Sunnah.com, the grade is Sahih from al-Bukhari's own collection, and links to Sunnah.com."
          caption="Right number, right words: a tick, the grade with its source, and a link to read it on Sunnah.com."
        />
        <Shot
          src="02-can-number-does-not-exist.png"
          width={1584}
          height={504}
          alt="An AI answer citing Sahih Muslim 5027, with a red exclamation mark. The box says Sahih Muslim has no hadith numbered 5027 on Sunnah.com."
          caption="A hadith number that does not exist: Sahih Muslim has no hadith 5027 on Sunnah.com."
        />
        <Shot
          src="03-can-made-up-words.png"
          width={1584}
          height={752}
          alt="An AI answer with a made-up saying about eating dates on Friday, cited as Sahih al-Bukhari 1, with a red exclamation mark. The box says these words are not in that hadith."
          caption="A real number with made-up words under it. The saying here was invented for the test. Bukhari 1 exists, but these words are not in it."
        />
        <Shot
          src="04-can-other-translation.png"
          width={1768}
          height={698}
          alt="An AI answer quoting 'Actions are judged by intentions' as Sahih al-Bukhari 1, with a grey question mark. The box says it is worded differently from Sunnah.com's English and is probably another translation."
          caption="A well-known hadith in a different English translation gets a question mark: compare the wording with Sunnah.com's English."
        />
        <Shot
          src="05-can-grade-with-grader.png"
          width={1768}
          height={628}
          alt="An AI answer quoting 'Seeking knowledge is a duty upon every Muslim' as Sunan Ibn Majah 224, with a green tick. The box shows the grade with its source: Grade (Darussalam): chain is very weak."
          caption="The tick means the words are in Ibn Majah 224. The grade is shown with who gave it (Darussalam), never as Ground Truth's own judgment."
        />
      </section>

      {/* does and does not */}
      <section className="mx-auto max-w-4xl px-6 py-14 border-t border-charcoal/10">
        <h2 className="text-3xl font-bold tracking-tight">What it does, and what it does not</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 max-w-3xl">
          <div>
            <h3 className="font-semibold text-charcoal">It does</h3>
            <ul className="mt-3 space-y-2 text-charcoal/80 leading-relaxed list-disc pl-5">
              <li>Check that a Quran surah and verse exist.</li>
              <li>Check quoted Arabic against the Quran text, ignoring vowel marks.</li>
              <li>Flag a surah name that does not match its number.</li>
              <li>Check that a hadith number exists in that collection on Sunnah.com.</li>
              <li>Check that quoted words are in that hadith.</li>
              <li>Link every hadith result to Sunnah.com.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-charcoal">It does not</h3>
            <ul className="mt-3 space-y-2 text-charcoal/80 leading-relaxed list-disc pl-5">
              <li>Grade a hadith, or say whether it is authentic.</li>
              <li>Rule on fiqh.</li>
              <li>Explain or judge tafsir.</li>
              <li>Score an English paraphrase of a verse.</li>
              <li>Tell you whether the chatbot&rsquo;s answer is right.</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 max-w-[33rem] text-charcoal/80 leading-relaxed">
          A tick only means the reference exists and any words matched to it are in the source.
          It checks the citation and nothing more. For questions of meaning, grading or practice,
          ask a qualified scholar.
        </p>
      </section>

      {/* privacy */}
      <section className="mx-auto max-w-4xl px-6 py-14 border-t border-charcoal/10">
        <h2 className="text-3xl font-bold tracking-tight">Privacy, in plain words</h2>
        <p className="mt-4 max-w-[33rem] text-charcoal/80 leading-relaxed">
          This is what the browser extension does with your data. The command line tool for
          developers is covered further down.
        </p>
        <ul className="mt-6 max-w-[33rem] space-y-4 text-charcoal/80 leading-relaxed">
          <li>
            <span className="text-charcoal font-semibold">Quran checks stay on your device.</span>{" "}
            The whole Quran text is inside the extension, so nothing is sent anywhere.
          </li>
          <li>
            <span className="text-charcoal font-semibold">
              For hadith, only the reference is sent.
            </span>{" "}
            Something like &ldquo;bukhari:1&rdquo; goes to Ground Truth&rsquo;s small lookup
            service, which looks it up in its copy of Sunnah.com. Never the page, your question or
            the quoted words.
          </li>
          <li>
            <span className="text-charcoal font-semibold">Your IP address</span> reaches the lookup
            service, as with any web request. It is used only to limit how many requests one
            address can make, and it is not logged.
          </li>
          <li>
            <span className="text-charcoal font-semibold">You can switch the hadith check off</span>{" "}
            in the popup (click the Ground Truth icon in your browser&rsquo;s toolbar). Hadith
            results then show a Sunnah.com link to check by hand.
          </li>
          <li>No accounts, no tracking, no analytics.</li>
        </ul>
        <p className="mt-6 text-sm text-warm-gray">
          The full policy is{" "}
          <a href={PRIVACY_URL} className={linkClass}>
            on GitHub
          </a>
          .
        </p>
      </section>

      {/* try it */}
      <section className="mx-auto max-w-4xl px-6 py-14 border-t border-charcoal/10">
        <h2 className="text-3xl font-bold tracking-tight">How to try it</h2>
        <ol className="mt-6 max-w-[33rem] space-y-4 text-charcoal/80 leading-relaxed list-decimal pl-5 marker:font-semibold marker:text-sage-dark">
          <li>
            Install it from the{" "}
            <a href={CHROME_URL} className={linkClass}>
              Chrome Web Store
            </a>{" "}
            or{" "}
            <a href={FIREFOX_URL} className={linkClass}>
              Firefox Add-ons
            </a>
            .
          </li>
          <li>
            Open the AI chatbot you use and ask for a hadith with its number, for example:{" "}
            <span className="text-charcoal">
              &ldquo;Give me a hadith about seeking knowledge, with the collection and hadith
              number.&rdquo;
            </span>
          </li>
          <li>
            After a moment a mark appears next to the reference. Hover over or click it for
            the details.
          </li>
          <li>
            On any other page, select some text, right-click, and choose{" "}
            <span className="text-charcoal font-semibold">Check with Ground Truth</span>. You can
            also paste text into the popup.
          </li>
        </ol>
        <p className="mt-6 max-w-[33rem] text-sm text-charcoal/80 leading-relaxed">
          The marks appear by themselves on seven of the most used AI chatbot websites (the store
          page lists them). On every other website, use the right-click check.
        </p>

        <div className="mt-2 grid gap-x-8 sm:grid-cols-2 items-start max-w-3xl">
          <Shot
            src="11-right-click-panel.png"
            width={784}
            height={402}
            alt="The Ground Truth panel after a right-click check: Quran 2:290 marked invalid because Al-Baqarah has 286 verses, and Sahih al-Bukhari 9999 marked not found on Sunnah.com."
            caption="Right-click a selection on any page: Quran and hadith results together."
          />
          <Shot
            src="12-popup.png"
            width={744}
            height={1192}
            narrow
            alt="The Ground Truth popup with pasted text, results for Sahih al-Bukhari 2017 (reference found) and Sahih Muslim 5027 (not found), and the switch for checking hadith references on Sunnah.com."
            caption="The popup: paste text to check it. The switch at the bottom turns the online hadith check on or off."
          />
        </div>
      </section>

      {/* cannot yet */}
      <section className="mx-auto max-w-4xl px-6 py-14 border-t border-charcoal/10">
        <h2 className="text-3xl font-bold tracking-tight">What it cannot do yet</h2>
        <p className="mt-4 max-w-[33rem] text-charcoal/80 leading-relaxed">
          It is a young tool, and these are the gaps we know about. When in doubt, open the
          Sunnah.com link and read the hadith yourself.
        </p>
        <ul className="mt-6 max-w-[33rem] space-y-3 text-charcoal/80 leading-relaxed list-disc pl-5">
          <li>
            <span className="text-charcoal font-semibold">
              It can pair a quote with the wrong reference
            </span>{" "}
            when two references sit close together, or when the reference is written in an unusual
            place: at the start of the next sentence, or on its own line above the quote. A correct
            hadith can then get a wrong exclamation mark. A made-up quote can also sit next to a
            tick, because it was checked against a different reference. The picture below shows
            one such case.
          </li>
          <li>
            <span className="text-charcoal font-semibold">Only the six books.</span> Other
            collections, such as Muwatta Malik or Riyad as-Salihin, are not checked yet.
          </li>
          <li>
            <span className="text-charcoal font-semibold">It needs the number.</span> A hadith quoted
            with no collection and number is not checked.
          </li>
          <li>
            <span className="text-charcoal font-semibold">English wording varies.</span> There is
            more than one English translation, so a question mark often just means &ldquo;compare
            the wording&rdquo;, not &ldquo;wrong&rdquo;.
          </li>
          <li>
            <span className="text-charcoal font-semibold">If the lookup service is down,</span>{" "}
            hadith results show a question mark and an &ldquo;Open on Sunnah.com&rdquo; link
            instead.
          </li>
        </ul>
        <Shot
          src="08-cannot-bracket-before-says.png"
          width={1768}
          height={610}
          alt="An AI answer naming Sahih al-Bukhari 1 and then, in brackets, Sahih Muslim 223 before a made-up quote. Bukhari 1 gets the exclamation mark and Muslim 223 gets only a tick, because the quote was checked against the earlier reference."
          caption="A known gap: the made-up quote follows Muslim 223 in brackets, but it is checked against Bukhari 1, the reference before it. Muslim 223 gets only a tick for existing."
        />
        <p className="mt-8 max-w-[33rem] text-charcoal/80 leading-relaxed">
          Found another case where it gets something wrong?{" "}
          <a href={`${GITHUB_URL}/issues/new/choose`} className={linkClass}>
            Report it on GitHub
          </a>{" "}
          (no coding needed), or email{" "}
          <a href="mailto:support@multimodeai.com" className={linkClass}>
            support@multimodeai.com
          </a>
          .
        </p>
      </section>

      {/* developers */}
      <section className="mx-auto max-w-4xl px-6 py-14 border-t border-charcoal/10">
        <h2 className="text-3xl font-bold tracking-tight text-balance">
          For developers: command line and MCP server
        </h2>
        <p className="mt-4 max-w-[33rem] text-charcoal/80 leading-relaxed">
          The same checks are on npm as{" "}
          <code className={codeClass}>@hududed/ground-truth-mcp</code>, for scripts and for AI
          agents that can check their own citations before showing them to anyone.
        </p>
        <ul className="mt-6 max-w-[33rem] space-y-5 text-charcoal/80 leading-relaxed">
          <li>
            Check some text from the command line:
            <pre className="mt-2 rounded-lg border border-charcoal/10 bg-charcoal text-cream text-xs p-4 overflow-x-auto">
              npx -y @hududed/ground-truth-mcp check &quot;your text here&quot;
            </pre>
          </li>
          <li>
            Add it to any MCP client as a server:
            <pre className="mt-2 rounded-lg border border-charcoal/10 bg-charcoal text-cream text-xs p-4 overflow-x-auto">
              {`{
  "mcpServers": {
    "ground-truth": {
      "command": "npx",
      "args": ["-y", "@hududed/ground-truth-mcp"]
    }
  }
}`}
            </pre>
            <p className="mt-3">
              It offers two tools, <code className={codeClass}>check_quran_citation</code> and{" "}
              <code className={codeClass}>check_hadith_citation</code>.
            </p>
          </li>
          <li>
            To run the extension from source, clone the repository, open{" "}
            <code className={codeClass}>chrome://extensions</code>, turn on Developer mode, click
            Load unpacked and choose the <code className={codeClass}>extension/</code> folder.
          </li>
        </ul>
        <p className="mt-6 max-w-[33rem] text-charcoal/80 leading-relaxed">
          One difference from the extension: when quoted words do not match the cited hadith, the
          command line tool and MCP server can send that quoted phrase to hadeethenc.com, to
          suggest where the words come from. To turn this off, add{" "}
          <code className={codeClass}>--no-hadeethenc</code> on the command line, or set{" "}
          <code className={codeClass}>GROUND_TRUTH_HADEETHENC=off</code> for the MCP server.
        </p>
      </section>

      {/* get it */}
      <section className="mx-auto max-w-4xl px-6 py-12 border-t border-charcoal/10 bg-beige">
        <h2 className="text-2xl font-bold tracking-tight">Get it</h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 text-sm">
          <div>
            <h3 className="font-semibold text-charcoal">Browser extension</h3>
            <p className="mt-2 text-charcoal/80 leading-relaxed">
              <a href={CHROME_URL} className={linkClass}>
                Chrome Web Store
              </a>{" "}
              (also Edge and Brave)
              <br />
              <a href={FIREFOX_URL} className={linkClass}>
                Firefox Add-ons
              </a>
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-charcoal">Source code and npm</h3>
            <p className="mt-2 text-charcoal/80 leading-relaxed">
              <a href={GITHUB_URL} className={linkClass}>
                github.com/multimodeai/ground-truth
              </a>
              <br />
              <a href={NPM_URL} className={linkClass}>
                npmjs.com/package/@hududed/ground-truth-mcp
              </a>
            </p>
            <p className="mt-1 text-warm-gray">FSL-1.1-MIT licensed.</p>
          </div>
        </div>
      </section>

      {/* sources */}
      <footer className="mx-auto max-w-4xl px-6 py-12 border-t border-charcoal/10 text-sm text-warm-gray">
        <p className="max-w-[33rem] rounded-lg border border-dashed border-charcoal/20 p-4 leading-relaxed">
          <span className="font-semibold text-charcoal">Sources.</span> Quran text: the Tanzil
          Project&rsquo;s Uthmani text (tanzil.net), used with attribution under its license.
          Hadith text and grades: Sunnah.com, with English translations belonging to their
          publishers. None of the hadith text is stored in the extension or the npm package.
        </p>
        <p className="mt-4">
          How it was first built, and the bugs found along the way:{" "}
          <a
            href="https://multimodeai.substack.com/p/ground-truth-a-fact-checker-for-ais"
            className={linkClass}
          >
            the newsletter post
          </a>{" "}
          (written for an earlier version).
        </p>
      </footer>
    </main>
  );
}
