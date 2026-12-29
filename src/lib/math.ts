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
  /** Scope of the verification, including any external proof steps. */
  verificationScope?: string;
  /** True for a checked Lean result within the stated scope. False may still include checked lemmas. */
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

interface Rejection {
  number: number;
  id: string;
  rootId: string;
  url: string;
  reason: "replacement" | "already-merged" | "other";
}

export interface PrStatusLedger {
  asOf: string;
  repo: string;
  author: string;
  totalPrs: number;
  mergedPrs: number;
  openPrs: number;
  prs: PrStatusRecord[];
  rejections: Rejection[];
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
  "out-f3-linearity",
  "sidon-analyticity-dichotomy",
  "baker-conjecture-order-quarter",
  "diao-linear-ropelength",
  "huppert-rho-sigma-solvable",
  "diestel-grothendieck-bidual",
  "proper-geodesic-ptolemy-cat0",
  "popa-weak-free-complementation",
  "eremenko-conjecture-speiser-class",
  "eremenko-conjecture-finite-order",
  "steklov-rigidity-euclidean-triangles",
  "graph-cstar-nuclear-dimension-one",
  "blackadar-semiprojective-inductive-limit",
  "pure-cstar-cu-regular",
  "amenable-actions-simple-af-algebras",
  "massey-ravichandran-multivariable-carpenter",
  "cassese-isotropic-morrey-dim14",
  "pure-cstar-k1-bijective",
  "schafhauser-conjecture-4-8",
  "steklov-polygons-vs-smooth-domains",
  "escaping-fast-escaping-components",
  "eckhardt-wu-conjecture-ii",
  "two-cartans-relative-gamma",
  "order-quarter-disconnected-escaping-set",
  "jiang-su-single-commutator",
  "nuclear-dimension-o-infinity-stability",
  "car-embedding-simple-infinite",
  "eremenko-conjecture-class-b",
  "order-quarter-escaping-spider-web",
  "connected-escaping-set-unbounded-complement",
  "connected-fast-escaping-level-no-web",
  "koszmider-ck-finite-powers",
  "malcev-multiplication-division-rings",
  "eremenko-subharmonic-horizontal-sections",
  "smirnov-hopfian-group-rings",
  "steklov-isospectral-different-boundary-laplace-spectra",
  "kim-kusner-torus-knot-instability",
  "optical-fibers-noncongruent-ends",
  "bellamy-single-composant",
  "coconvex-approximation-critical-index",
  "fixed-point-property-direct-two-sums",
  "clamped-quotient-ellipsoid",
  "nevo-petersen-clique-vectors",
  "hart-van-mill-stone-cech-closures",
  "arhangelskii-collins-connected-submaximal",
  "shunkov-locally-finite-products",
  "shevrin-finitely-presented-nilsemigroups",
  "plotkin-ascendant-soluble",
  "directed-double-ray-non-ubiquity",
  "haagerup-complex-grothendieck-disproof",
  "hartley-complete-locally-finite-groups",
  "total-coloring-delta-plus-four-lean4",
  "rota-basis-conjecture-rank-5",
  "fuglede-cyclic-groups-pnm-lean4",
  "herzog-schonheim-five-primes",
  "marton-pfr-exponent-below-5",
];

export const LEAD_ORIGINAL_SLUGS = [
  ...FLAGSHIP_LEAN_SLUGS,
  "bernoulli-fourier-frames",
  "cyclic-tight-triangulations-20m-9",
  "bagchi-tight-complex-mixed-links",
  "binary-abelian-cubes",
  "vovsi-irreducible-nil-representations",
  "isaacs-equal-partition-nonabelian-component",
  "erdos-617-balanced-colouring-cutoff-3200",
  "erdos-szemeredi-three-sunflower-free-capacity",
  "dyck-transpositions-cutoff",
  "dyck-transpositions-exact-spectral-gap",
  "rooted-binary-tree-ordinary-decks",
  "wilf-inequality-beyond-three-multiplicities",
  "erdos-szekeres-es7-72",
  "spencer-discrepancy-2833771",
  "chromatic-number-r3-at-least-10",
  "fourier-entropy-influence-product-spaces",
  "hadamard-maximal-determinant-order-23",
  "covering-systems-minimum-modulus-13224",
  "ryser-conjecture-intersecting",
  "lieb-thirring-3d-constant-113",
  "ambidextrous-moving-sofa-1652",
  "dudeney-no-three-in-line-156308",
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

// Keep the site verdict separate from the state of the GitHub pull request.
export const submissionStates = ["merged", "pending", "rejected"] as const;
export type Submission = Pick<MathPR, "number" | "id" | "url"> & {
  state: typeof submissionStates[number];
  reason?: Rejection["reason"];
};

export function paperSubmissions(p: MathPaper): Submission[] {
  const submissions = new Map<number, Submission>();
  for (const pr of p.prs ?? []) {
    const record = prByNumber.get(pr.number);
    if (!record) continue;
    const state = record.state === "merged" ? "merged" : "pending";
    submissions.set(pr.number, {number:pr.number, id:record.id, url:record.url, state});
  }
  for (const r of prStatus.rejections) {
    if (!p.rootIds?.includes(r.rootId) || prByNumber.get(r.number)?.state === "merged") continue;
    submissions.set(r.number, {...r, state:"rejected"});
  }
  return [...submissions.values()].sort((a,b) => b.number - a.number);
}

export function submissionSummary(rows: Submission[]) {
  if (rows.length === 1) {
    const [row] = rows;
    if (row.state === "merged") return "Merged";
    if (row.state === "rejected") {
      return row.reason === "other" ? "Rejected" : "Rejected · proof already on file";
    }
    return row.id.startsWith("[batch]") ? "Batch awaiting review" : "Submitted";
  }
  return submissionStates.flatMap(state => {
    const count = rows.filter(row => row.state === state).length;
    return count ? [count + " " + state] : [];
  }).join(" · ");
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

export function verificationTier(p: MathPaper): string {
  return p.verificationScope ?? scopeLabel(p);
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
  const year = p.date.slice(0, 4);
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
