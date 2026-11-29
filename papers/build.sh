#!/usr/bin/env bash
# Build the three papers' PDFs from their LaTeX sources and copy them to
# public/papers/<slug>.pdf, where the site serves them.
#
# Needs a TeX Live installation (2024 or later) with pdfLaTeX, BibTeX and
# latexmk on the PATH, plus the packages newtx, bera, microtype, titlesec,
# booktabs, caption, enumitem, natbib, pgfplots, xurl and hyperref (all in a
# full TeX Live; on macOS, MacTeX). Also needs pdffonts (poppler) for the
# font checks, and stops if it is missing.
#
# Usage: papers/build.sh            build all three
#        papers/build.sh token-tax  build one
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
root="$(cd "$here/.." && pwd)"
out="$here/.build"
slugs=("plain-gh-is-hard-to-beat" "token-tax" "what-ai-models-read")
if [ "$#" -gt 0 ]; then slugs=("$@"); fi

if ! command -v pdffonts >/dev/null 2>&1; then
  echo "error: pdffonts not found; install poppler (brew install poppler) so the font checks can run" >&2
  exit 1
fi

# Fixed timestamps (here) and PDF ID (mmpreprint.sty) so rebuilding unchanged
# sources gives the same PDF in any checkout.
export SOURCE_DATE_EPOCH="${SOURCE_DATE_EPOCH:-1795910400}" # 29 Nov 2026 00:00 UTC
export FORCE_SOURCE_DATE=1
# The shared style (mmpreprint.sty) and bibliography (references.bib) live here.
export TEXINPUTS="$here:${TEXINPUTS:-}"
export BIBINPUTS="$here:${BIBINPUTS:-}"

for slug in "${slugs[@]}"; do
  src="$here/$slug"
  build="$out/$slug"
  mkdir -p "$build"
  echo "== $slug"
  (
    cd "$src"
    latexmk -pdf -interaction=nonstopmode -halt-on-error -file-line-error \
      -outdir="$build" -quiet main.tex
  )
  log="$build/main.log"
  if grep -q "Overfull \\\\hbox" "$log"; then
    echo "error: overfull lines in $slug (see $log):" >&2
    grep -A1 "Overfull \\\\hbox" "$log" >&2
    exit 1
  fi
  if grep -Eq "Citation .* undefined|There were undefined references" "$log"; then
    echo "error: undefined citations or references in $slug" >&2
    exit 1
  fi
  fonts="$(pdffonts "$build/main.pdf" | tail -n +3)"
  if echo "$fonts" | awk '{ if ($0 ~ /Type 3/) bad=1 } END { exit !bad }'; then
    echo "error: Type 3 font in $slug" >&2
    echo "$fonts" >&2
    exit 1
  fi
  if echo "$fonts" | awk '{ if ($(NF-4) != "yes") bad=1 } END { exit !bad }'; then
    echo "error: a font is not embedded in $slug" >&2
    echo "$fonts" >&2
    exit 1
  fi
  cp "$build/main.pdf" "$root/public/papers/$slug.pdf"
  echo "   wrote public/papers/$slug.pdf"
done
