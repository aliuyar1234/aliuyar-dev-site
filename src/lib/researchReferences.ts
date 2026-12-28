// Verified external benchmark listings and scholarly citations for AI research papers.
// Maintained individually with explicit scope notes; none implies human peer review.
export type ResearchReference = {
  slug: string;
  kind: "Benchmark listing" | "Citation";
  title: string;
  source: string;
  url: string;
  text: string;
  detail: string;
  checked: string;
  links?: { label: string; url: string }[];
  submission?: string;
};

export const researchReferences: ResearchReference[] = [
  {
    slug: "first-unsafe-step-dpo",
    kind: "Benchmark listing",
    checked: "28 Dec 2026",
    title: "First-Unsafe-Step Counterfactual DPO",
    source: "McGill-DMaS / ODCV-Bench",
    url: "https://github.com/McGill-DMaS/ODCV-Bench#used-by",
    text: "McGill University’s Decision Making Lab lists this held-out ODCV-Bench safety fine-tuning study publicly under Used By, alongside Microsoft, Google DeepMind, Fangcun AI, Second Look Fellowship, Bozoukov et al., and Yan et al.",
    detail: "External benchmark-maintainer listing of study usage; not an endorsement or peer-reviewed evaluation.",
    links: [
      { label: "Pinned README", url: "https://github.com/McGill-DMaS/ODCV-Bench/blob/fa8c0c1b8ff28c5e8e53428d5c53eac665792cb4/README.md#used-by" },
    ],
  },
  {
    slug: "selective-revocation-and-replay",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Selective Revocation and Replay",
    source: "Causeway & MEMO",
    url: "https://github.com/arnav-156/Causeway/blob/3c81c503d259a65c4992970aabbcd4abbc54b819/docs/PRIOR_ART.md",
    text: "Cited as closest prior work on post-compromise agent-memory recovery in Causeway’s prior-art comparison (alongside MIT RETRO, Microsoft FIDES, and Google DeepMind CaMeL) and in MEMO’s literature and novelty comparison.",
    detail: "Also registered under Uyar2026Selective (DOI 10.5281/zenodo.18967060) in the IEEE S&P 2027 SoK corpus key registry (automated PDF fetch marked not_obtained). These records document prior-art and literature comparison rather than peer review or runtime code execution.",
    links: [
      { label: "MEMO novelty comparison", url: "https://github.com/IanJ332/Memo/blob/bc8e1b7ac84f0fc3a86291e4b6d7935ba8c6c3e4/research/literature/NOVELTY_COMPARISON.md" },
      { label: "MEMO BibTeX entry", url: "https://github.com/IanJ332/Memo/blob/bc8e1b7ac84f0fc3a86291e4b6d7935ba8c6c3e4/paper/references.bib#L63-L70" },
      { label: "SoK corpus registry", url: "https://github.com/csshafiqahmed/IEEE-S-P-2027/blob/14d4fce60d7e678d5491f2903aaa898d854a010c/corpus/sources/CORPUS_KEYS.json" },
    ],
  },
];

export const researchReferenceFor = (slug: string) =>
  researchReferences.find((item) => item.slug === slug);

export function researchReferenceTerms(slug: string) {
  const item = researchReferenceFor(slug);
  if (!item) return "";
  return [
    item.title,
    item.source,
    item.kind,
    item.text,
    item.detail,
    ...(item.links ?? []).map((l) => l.label),
  ].join(" ");
}
