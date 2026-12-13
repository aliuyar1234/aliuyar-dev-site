# aliuyar.dev

Ali Uyar’s personal site collects AI research, mathematics and essays. Static Astro site, deployed by Cloudflare Pages on every push to `main`.

## Stack

- Astro 5, static output, `trailingSlash: "always"` (Cloudflare serves pages as directories)
- Plain CSS with tokens in `src/styles/global.css`; Mona Sans and Source Serif 4 (essay text), self-hosted via Fontsource
- React only for one island from React Bits: the hero background (`Threads`, raw WebGL2, started when the browser is idle)
- Anatomy figures: isometric SVG instruments built with the kit in `src/figures/kit/`

## Layout

```
src/content/research.json   papers: slug, title, short, theme, featured, finding, abstract, data-sheet fields, links
src/content/math.json       original papers, formalizations and notes
src/content/writing.json    essays (lines; "## " heading, "- " list item)
src/lib/                    site constants, paper and essay helpers
src/pages/                  home, research, math, articles, contact, search index, 404, RSS
src/figures/<slug>/         one anatomy figure per folder: art.mjs (static SVG at build time), live.js (motion), Figure.astro
public/papers/              paper PDFs
public/og/                  generated Open Graph images
```

A paper gets its plate by adding `src/figures/<paper slug>/Figure.astro`; the paper page and its OG image pick it up automatically.

## Commands

```bash
npm install
npm run dev                  # http://localhost:4321
npm run build                # builds dist/ and checks links, metadata and search coverage
npm test                     # checks Left to Solve verdicts, counts and batch assignments
npm run og                   # regenerate public/og/*.png (headless Chrome)
node scripts/generate_favicons.mjs   # favicon.ico and PNGs from public/favicon.svg
npm run sync:research-pdfs   # pull paper PDFs from the linked GitHub repos
```

Figure previews and checks run from each figure folder: `node src/figures/<slug>/build.mjs` (add `--audit` where the figure has round parts or pipes).

## Mathematics

The homepage takes its three math selections from the start of `FLAGSHIP_LEAN_SLUGS` in `src/lib/math.ts`. The math overview uses that list and `LEAD_ORIGINAL_SLUGS`. Short titles and introductions live in `src/lib/highlights.ts`.

The four collections come from `src/lib/mathCollections.ts`. Map any new original subject to a field there. For a featured theorem, link the exact declaration at a fixed commit and add the illustration in `MathDrawing.astro`. Add citations, catalogue entries and automated checks to `src/lib/mathReferences.ts`. The overview, corresponding paper and search index use the same records. Keep the scope of each check explicit.

The existing daily sync reads GitHub and the Left to Solve open-rejections feed. A project rejection removes a still-open PR from the pending count. A subsequent merge takes precedence. The sync stops before writing if the feed is unavailable or incomplete. Batch PRs count once in the totals and appear under each paper they cover.

The build checks that every math item appears in exactly one collection, has a citation section and is searchable. The original paper URLs stay stable when a paper moves between sections.
