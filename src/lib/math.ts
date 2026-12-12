import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import mathData from "../content/math.json";
import prStatusData from "../content/pr-status.json";
import { SITE } from "./site";

export type MathKind = "original" | "formalization";
export type MathScope = "original" | "direct" | "modular" | "reduction" | "open-problem" | "notes";
export type MathRankTier = "lead" | "archive";

export interface MathPR {
  number: number;
  id: string;
  url: string;
  status: string;
}

export interface MathPaper {
  slug: string;
  kind: MathKind;
  scope?: MathScope;
  rankTier?: MathRankTier;
  domain: string;
  featured: boolean;
  title: string;
  short: string;
  date: string;
  metric: string;
  verificationBadge: string;
  finding: string;
  contribution: string;
  abstract: string;
  whyItMatters: string;
  setup: string;
  methods: string[];
  leanLines: number;
  leanFiles?: number;
  originalTheorem?: string;
  prCount?: number;
  mergedCount?: number;
  openCount?: number;
  prs?: MathPR[];
  rootIds?: string[];
  folder?: string;
  cluster?: string;
  pdfUrl: string;
  codeUrl: string;
  doi?: string;
  tags: string[];
  credits?: string;
  statusNote?: string;
  /** false when a Lean file exists but no successful build is on record */
  leanChecked?: boolean;
}

export interface PrStatusRecord {
  number: number;
  id: string;
  rootId: string;
  rootIds?: string[];
  state: "merged" | "open";
  headSha: string;
  mergedAt: string | null;
  createdAt: string;
  url: string;
}

export interface PrStatusLedger {
  asOf: string;
  upstreamRepo: string;
  author: string;
  totalPrs: number;
  mergedPrs: number;
  openPrs: number;
  prs: PrStatusRecord[];
  roots?: RootStatusRecord[];
}

export interface RootStatusRecord {
  id: string;
  found: boolean;
  title?: string;
  kind?: string | null;
  solved?: boolean;
  solvedBy?: string | null;
  contributors?: string[];
  userIsSolver?: boolean;
  userIsContributor?: boolean;
  stepsTotal?: number;
  stepsSolved?: number;
}

export interface MathArchiveData {
  summary: {
    totalPapers: number;
    originalPapers: number;
    formalizationPapers: number;
    totalPrs: number;
    mergedPrs: number;
    openPrs: number;
    ltsLeanLines: number;
    originalLeanLines: number;
    totalLeanLines: number;
    compendiumPdfUrl: string;
    compendiumDoi?: string;
    leftToSolveUrl: string;
    originalRepoUrl: string;
    boundsRepoUrl?: string;
    formalizationsRepoUrl: string;
  };
  papers: MathPaper[];
}

const publicDir = join(process.cwd(), "public");
const assetVersionCache = new Map<string, string>();

export function versionedPublicAsset(url: string): string {
  if (!url.startsWith("/") || url.includes("?")) return url;
  const cached = assetVersionCache.get(url);
  if (cached) return cached;
  const filePath = join(publicDir, url.slice(1));
  if (!existsSync(filePath)) return url;
  const hash = createHash("sha256").update(readFileSync(filePath)).digest("hex").slice(0, 8);
  const versioned = `${url}?v=${hash}`;
  assetVersionCache.set(url, versioned);
  return versioned;
}

const rawArchive = mathData as MathArchiveData;
export const mathArchive: MathArchiveData = {
  summary: {
    ...rawArchive.summary,
    compendiumPdfUrl: versionedPublicAsset(rawArchive.summary.compendiumPdfUrl),
  },
  papers: rawArchive.papers.map((paper) => ({
    ...paper,
    pdfUrl: versionedPublicAsset(paper.pdfUrl),
  })),
};
export const prStatus = prStatusData as PrStatusLedger;
export const mathPapers = mathArchive.papers;
export const mathSummary = mathArchive.summary;

export const notesPapers = mathPapers.filter((p) => p.scope === "notes");
export const originalMathPapers = mathPapers.filter(
  (p) => p.kind === "original" && p.scope !== "notes" && p.scope !== "open-problem",
);
export const openProblemPapers = mathPapers.filter((p) => p.scope === "open-problem");
export const formalizationPapers = mathPapers.filter(
  (p) => p.kind === "formalization" && p.scope !== "open-problem" && p.scope !== "notes",
);

export const mathPaperBySlug = (slug: string) => mathPapers.find((p) => p.slug === slug);

export const FLAGSHIP_LEAN_SLUGS = [
  "chromatic-number-r3-at-least-10",
  "rota-basis-conjecture-rank-5",
  "erdos-szekeres-es7-72",
  "fourier-entropy-influence-product-spaces",
  "total-coloring-delta-plus-four-lean4",
  "haagerup-complex-grothendieck-disproof",
  "fuglede-cyclic-groups-pnm-lean4",
  "covering-systems-minimum-modulus-13224",
  "marton-pfr-exponent-below-5",
  "erdos-minimum-overlap-bound",
];

export const LEAD_ORIGINAL_SLUGS = [
  ...FLAGSHIP_LEAN_SLUGS,
  "herzog-schonheim-five-primes",
  "hadamard-maximal-determinant-order-23",
  "lieb-thirring-3d-constant-113",
  "total-coloring-delta-plus-three-large-degree",
  "hadwiger-k7-minor-free-7-colorable",
  "edge-folkman-652",
  "tuza-conjecture-below-27-10",
  "vizing-conjecture-domination-product",
  "dudeney-no-three-in-line-156308",
  "ambidextrous-moving-sofa-1652",
  "hadwiger-illumination-dimensions-4-to-8",
  "ryser-conjecture-intersecting",
  "fractional-chromatic-triangle-free-deg4",
  "caccetta-haggkvist-all-orders",
];

export const LEAD_FORMALIZATION_SLUGS = [
  "aharoni-berger-infinite-menger-lean4",
  "gromov-polynomial-growth-lean4",
  "guth-katz-distinct-distances-lean4",
  "alspach-conjecture-lean4",
  "thomassen-hamilton-cycles-lean4",
  "artin-primitive-roots-lean4",
];

export const flagshipOriginals = FLAGSHIP_LEAN_SLUGS.map(mathPaperBySlug).filter((p): p is MathPaper => Boolean(p));
export const leadOriginals = LEAD_ORIGINAL_SLUGS.map(mathPaperBySlug).filter((p): p is MathPaper => Boolean(p));
export const secondaryLeadOriginals = leadOriginals.filter((p) => !FLAGSHIP_LEAN_SLUGS.includes(p.slug));
export const furtherOriginals = originalMathPapers.filter((p) => !LEAD_ORIGINAL_SLUGS.includes(p.slug));
export const leadFormalizations = LEAD_FORMALIZATION_SLUGS.map(mathPaperBySlug).filter(
  (p): p is MathPaper => Boolean(p),
);

export const prByNumber = new Map(prStatus.prs.map((r) => [r.number, r]));
export const rootById = new Map((prStatus.roots ?? []).map((r) => [r.id, r]));

/** Live state of a paper's Left to Solve submissions, read from the daily-synced PR ledger. */
export type PaperStatus = "merged" | "partial" | "submitted" | "local";

export function paperStatus(p: MathPaper): PaperStatus {
  const prs = p.prs ?? [];
  if (prs.length === 0) return "local";
  const merged = prs.filter((pr) => (prByNumber.get(pr.number)?.state ?? pr.status) === "merged").length;
  if (merged === prs.length) return "merged";
  return merged > 0 ? "partial" : "submitted";
}

export function paperStatusLabel(p: MathPaper): string {
  switch (paperStatus(p)) {
    case "merged":
      return "Merged on Left to Solve";
    case "partial":
      return "Partly merged on Left to Solve";
    case "submitted":
      return "Submitted to Left to Solve";
    default:
      return "Standalone result";
  }
}

export function prStateLabel(state: string): string {
  return state === "merged" ? "merged" : "open";
}

/** Root problems touched by the site's papers, split by who closed them on Left to Solve. */
export const rootCounts = (() => {
  const ids = new Set(mathPapers.flatMap((p) => p.rootIds ?? []));
  let bySelf = 0;
  let withSelf = 0;
  let byOthers = 0;
  let open = 0;
  for (const id of ids) {
    const r = rootById.get(id);
    if (!r || !r.found || !r.solved) open += 1;
    else if (r.userIsSolver) bySelf += 1;
    else if (r.userIsContributor) withSelf += 1;
    else byOthers += 1;
  }
  return { touched: ids.size, bySelf, withSelf, byOthers, open };
})();

export function scopeLabel(p: MathPaper): string {
  if (p.scope === "direct") return "Direct proof";
  if (p.scope === "modular") return "Modular suite";
  if (p.scope === "reduction") return "Reduction";
  if (p.scope === "open-problem") return "Open problem";
  if (p.scope === "notes") return "Notes";
  if (p.kind === "original") return p.verificationBadge;
  return "Lean 4";
}

/** Normalized 4-tier verification class for scannable index views. */
export function verificationTier(p: MathPaper): string {
  if (p.slug === "chromatic-number-r3-at-least-10") return "Theorem A · Lean 4.35.0 end-to-end";
  if (p.slug === "hadamard-maximal-determinant-order-23") return p.verificationBadge;
  if (p.kind !== "original") return scopeLabel(p);
  if (p.leanLines > 0) {
    if (
      p.leanChecked !== false &&
      !/exact|certificate|partial|reduction|computation|recount|exhaustive|refinement|parametric|explicit|base/i.test(
        p.verificationBadge,
      )
    ) {
      return "Lean 4 · end-to-end";
    }
    return "Lean 4 + exact certificate";
  }
  if (p.slug === "total-coloring-delta-plus-three-large-degree") return p.verificationBadge;
  if (/written|paper/i.test(p.verificationBadge)) return "Exact certificate + written proof";
  return "Exact certificate";
}

/** Concise 1–2 sentence index summary (keeps full finding & abstract on each paper page). */
export function briefSummary(p: MathPaper, maxChars = 230): string {
  const src = (p.contribution || p.finding || "").replace(/\s+/g, " ").trim();
  if (src.length <= maxChars) return src;
  const firstSent = src.match(/^.+?[.!?](?:\s|$)/);
  if (firstSent && firstSent[0].trim().length <= maxChars + 30 && firstSent[0].trim().length >= 60) {
    return firstSent[0].trim();
  }
  const cut = src.slice(0, maxChars).replace(/\s+\S*$/, "");
  return cut.endsWith(".") ? cut : `${cut}…`;
}

export const mathDoiUrl = (doi?: string) => (doi ? `https://doi.org/${doi}` : "");

export function mathBibtex(p: MathPaper): string {
  const year = "2026";
  const key = `uyar${year}_${p.slug.replace(/[^a-z0-9]/gi, "_")}`;
  const url = p.doi ? mathDoiUrl(p.doi) : `${SITE.url}/math/${p.slug}/`;
  const note =
    p.kind === "original"
      ? `${p.verificationBadge}. Code: ${p.codeUrl}`
      : `Lean 4 formalization technical note (${p.originalTheorem ?? "FormalConjectures"}). Code: ${p.codeUrl}`;
  return [
    `@misc{${key},`,
    `  author    = {Uyar, Ali},`,
    `  title     = {${p.title}},`,
    `  year      = {${year}},`,
    p.doi ? `  publisher = {Zenodo},` : "",
    p.doi ? `  doi       = {${p.doi}},` : "",
    `  url       = {${url}},`,
    `  note      = {${note}}`,
    `}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export const compendiumBibtex = [
  `@misc{uyar2026_lean4_landmark_formalizations,`,
  `  author    = {Uyar, Ali},`,
  `  title     = {Lean 4 Proofs on Left to Solve: Root Proofs, Reduction Steps and Open-Problem Submissions},`,
  `  year      = {2026},`,
  mathSummary.compendiumDoi ? `  publisher = {Zenodo},` : "",
  mathSummary.compendiumDoi ? `  doi       = {${mathSummary.compendiumDoi}},` : "",
  `  url       = {${mathSummary.compendiumDoi ? mathDoiUrl(mathSummary.compendiumDoi) : `${SITE.url}/math/`}},`,
  `  note      = {Compendium PDF and ${mathSummary.ltsLeanLines.toLocaleString("en-US")} lines of Lean 4 source code: ${mathSummary.formalizationsRepoUrl}}`,
  `}`,
]
  .filter(Boolean)
  .join("\n");
