import mathData from "../content/math.json";
import prStatusData from "../content/pr-status.json";
import { SITE } from "./site";

export type MathKind = "original" | "formalization";
export type MathScope = "original" | "direct" | "modular" | "reduction";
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
  verifiedPendingCount?: number;
  prs?: MathPR[];
  rootIds?: string[];
  folder?: string;
  cluster?: string;
  pdfUrl: string;
  codeUrl: string;
  tags: string[];
}

export interface PrStatusRecord {
  number: number;
  id: string;
  rootId: string;
  state: "merged" | "pending";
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
  pendingPrs: number;
  prs: PrStatusRecord[];
}

export interface MathArchiveData {
  summary: {
    totalPapers: number;
    originalPapers: number;
    formalizationPapers: number;
    landmarkTheorems: number;
    totalPrs: number;
    mergedPrs: number;
    verifiedPendingPrs: number;
    ltsLeanLines: number;
    originalLeanLines: number;
    totalLeanLines: number;
    compendiumPdfUrl: string;
    leftToSolveUrl: string;
    originalRepoUrl: string;
    formalizationsRepoUrl: string;
  };
  papers: MathPaper[];
}

export const mathArchive = mathData as MathArchiveData;
export const prStatus = prStatusData as PrStatusLedger;
export const mathPapers = mathArchive.papers;
export const mathSummary = mathArchive.summary;

export const originalMathPapers = mathPapers.filter((p) => p.kind === "original");
export const formalizationPapers = mathPapers.filter((p) => p.kind === "formalization");

export const mathPaperBySlug = (slug: string) => mathPapers.find((p) => p.slug === slug);

export const LEAD_ORIGINAL_SLUGS = [
  "edge-folkman-652",
  "ryser-conjecture-intersecting",
  "ryser-conjecture-4-partite",
  "caccetta-haggkvist-all-orders",
  "turan-density-k4-minus",
];

export const LEAD_FORMALIZATION_SLUGS = [
  "aharoni-berger-infinite-menger-lean4",
  "gromov-polynomial-growth-lean4",
  "guth-katz-distinct-distances-lean4",
  "alspach-conjecture-lean4",
  "thomassen-hamilton-cycles-lean4",
  "artin-primitive-roots-lean4",
];

export const leadOriginals = LEAD_ORIGINAL_SLUGS.map(mathPaperBySlug).filter((p): p is MathPaper => Boolean(p));
export const furtherOriginals = originalMathPapers.filter((p) => !LEAD_ORIGINAL_SLUGS.includes(p.slug));
export const leadFormalizations = LEAD_FORMALIZATION_SLUGS.map(mathPaperBySlug).filter(
  (p): p is MathPaper => Boolean(p),
);

export const prByNumber = new Map(prStatus.prs.map((r) => [r.number, r]));

export function scopeLabel(p: MathPaper): string {
  if (p.scope === "direct") return "Direct proof";
  if (p.scope === "modular") return "Modular suite";
  if (p.scope === "reduction") return "Reduction";
  if (p.kind === "original") return p.verificationBadge;
  return "Lean 4";
}

export function mathBibtex(p: MathPaper): string {
  const year = "2026";
  const key = `uyar${year}_${p.slug.replace(/[^a-z0-9]/gi, "_")}`;
  const url = `${SITE.url}/math/${p.slug}/`;
  const note =
    p.kind === "original"
      ? `${p.verificationBadge}. Code: ${p.codeUrl}`
      : `Lean 4 formalization technical note (${p.originalTheorem ?? "FormalConjectures"}). Code: ${p.codeUrl}`;
  return `@misc{${key},
  author = {Uyar, Ali},
  title  = {${p.title}},
  year   = {${year}},
  url    = {${url}},
  note   = {${note}}
}`;
}

export const compendiumBibtex = `@misc{uyar2026_lean4_landmark_formalizations,
  author = {Uyar, Ali},
  title  = {Half a Million Lines of Verified Mathematics: Machine-Checked Lean 4 Formalizations of 47 Landmark Theorems},
  year   = {2026},
  url    = {${SITE.url}/math/},
  note   = {Compendium PDF and ${mathSummary.ltsLeanLines.toLocaleString("en-US")} lines of Lean 4 source code: ${mathSummary.formalizationsRepoUrl}}
}`;
