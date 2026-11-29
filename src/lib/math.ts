import mathData from "../content/math.json";
import { SITE } from "./site";

export type MathKind = "original" | "formalization";

export interface MathPR {
  number: number;
  id: string;
  url: string;
  status: string;
}

export interface MathPaper {
  slug: string;
  kind: MathKind;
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
export const mathPapers = mathArchive.papers;
export const mathSummary = mathArchive.summary;

export const originalMathPapers = mathPapers.filter((p) => p.kind === "original");
export const formalizationPapers = mathPapers.filter((p) => p.kind === "formalization");

export const mathPaperBySlug = (slug: string) => mathPapers.find((p) => p.slug === slug);

export const MATH_DOMAINS = Array.from(new Set(mathPapers.map((p) => p.domain))).sort();

export function mathBibtex(p: MathPaper): string {
  const year = p.date.slice(0, 4);
  const key = `uyar${year}_${p.slug.replace(/[^a-z0-9]/gi, "_")}`;
  const url = `${SITE.url}/math/${p.slug}/`;
  const note =
    p.kind === "original"
      ? `Manuscript with Lean 4 formalization (${p.verificationBadge}). Code: ${p.codeUrl}`
      : `Machine-checked Lean 4 formalization companion report (${p.originalTheorem ?? "Landmark theorem"}). Code: ${p.codeUrl}`;
  return `@misc{${key},
  author = {Uyar, Ali},
  title  = {${p.title}},
  year   = {${year}},
  url    = {${url}},
  note   = {${note}}
}`;
}
