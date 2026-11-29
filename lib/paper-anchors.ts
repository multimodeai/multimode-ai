// Anchors and a contents list for the paper pages under /papers.
// Every section heading, table caption and figure gets a stable id built from
// its own label, so a reader can link straight to "#section-4-2" or "#table-3".

export type ContentsItem = { id: string; label: string; children: ContentsItem[] };

// "4.2 The ceiling" -> "section-4-2"; "Table 3. ..." -> "table-3";
// "Figure 1. ..." -> "figure-1"; anything unnumbered ("References") -> "references".
export function anchorId(label: string): string {
  const text = label.replace(/\s+/g, " ").trim();
  const section = text.match(/^(\d+(?:\.\d+)*)\.?\s/);
  if (section) return `section-${section[1].replace(/\./g, "-")}`;
  const numbered = text.match(/^(Table|Figure)\s+(\d+)\b/i);
  if (numbered) return `${numbered[1].toLowerCase()}-${numbered[2]}`;
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Builds a two-level contents list from (level, label) pairs in page order:
// level 2 headings become entries, level 3 headings nest under the last one.
export function buildContents(
  headings: { level: 2 | 3; label: string }[],
): ContentsItem[] {
  const items: ContentsItem[] = [];
  for (const h of headings) {
    const item: ContentsItem = { id: anchorId(h.label), label: h.label, children: [] };
    const parent = items[items.length - 1];
    if (h.level === 3 && parent) parent.children.push(item);
    else items.push(item);
  }
  return items;
}

const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const anchorLink = (id: string, what: string) =>
  `<a class="anchor" href="#${id}" aria-label="Link to this ${what}">#</a>`;

// For pages whose body is static HTML: adds an id and a small anchor link to
// every h2/h3, table caption (<p class="tcap"><b>Table N.</b>) and figure
// (<figure> with <figcaption><b>Figure N.</b>), and returns the contents list
// built from the headings. The abstract heading is left out of the contents.
export function anchorHtml(html: string): { html: string; contents: ContentsItem[] } {
  const headings: { level: 2 | 3; label: string }[] = [];
  let out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, lvl: string, inner: string) => {
    const label = stripTags(inner);
    const id = anchorId(label);
    if (label !== "Abstract") headings.push({ level: Number(lvl) as 2 | 3, label });
    return `<h${lvl} id="${id}">${inner} ${anchorLink(id, "section")}</h${lvl}>`;
  });
  out = out.replace(
    /<p class="tcap"><b>(Table \d+)\.<\/b>([\s\S]*?)<\/p>/g,
    (_m, label: string, caption: string) => {
      const id = anchorId(label);
      return `<p class="tcap" id="${id}"><b>${label}.</b>${caption} ${anchorLink(id, "table")}</p>`;
    },
  );
  out = out.replace(
    /<figure>([\s\S]*?<figcaption><b>(Figure \d+)\.<\/b>[\s\S]*?)<\/figcaption>/g,
    (_m, body: string, label: string) => {
      const id = anchorId(label);
      return `<figure id="${id}">${body} ${anchorLink(id, "figure")}</figcaption>`;
    },
  );
  return { html: out, contents: buildContents(headings) };
}
