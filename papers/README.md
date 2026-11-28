# Paper PDFs

LaTeX sources for the PDFs served at `/papers/<slug>.pdf`. The web pages under
`app/papers/<slug>/` carry the same text in a web layout, so a change to a
paper's text, tables or references belongs in both places.

| Folder | Paper | DOI (reserved on Zenodo) |
|---|---|---|
| `plain-gh-is-hard-to-beat/` | Plain gh Is Hard to Beat (full paper) | 10.5281/zenodo.24634662 |
| `token-tax/` | The Token Tax (technical note) | 10.5281/zenodo.24634664 |
| `what-ai-models-read/` | What AI models actually read on your page (technical note) | 10.5281/zenodo.24634666 |

Shared files: `mmpreprint.sty` (layout: one column, Times, numbered sections,
page numbers, title block, page-1 footer with date, DOI and licence) and
`references.bib` (every reference, checked against its source). Each paper's
`main.tex` sets its title, kind, dates and DOI at the top. Plain gh's two
figures are `fig1.tex` and `fig2.tex` (pgfplots, drawn from the table data).

## Build

Needs TeX Live 2024 or later (MacTeX on macOS) with pdfLaTeX, BibTeX and
latexmk, and poppler's `pdffonts` for the font check (the script stops if
`pdffonts` is missing).

```bash
papers/build.sh               # all three
papers/build.sh token-tax     # one
```

The script builds into `papers/.build/` (ignored by git), fails on overfull
lines, undefined citations, Type 3 fonts or unembedded fonts, and copies each
PDF to `public/papers/<slug>.pdf`. Timestamps are fixed with
`SOURCE_DATE_EPOCH` and the PDF ID with `\pdftrailerid` in `mmpreprint.sty`,
so unchanged sources rebuild to identical PDFs in any checkout. Commit the
regenerated PDFs together with the source change.
