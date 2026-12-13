// Each link points to the record for this result, including the scope of any checks.
export type MathReference = {
  slug: string;
  title: string;
  source: string;
  url: string;
  text: string;
  detail: string;
  links?: { label: string; url: string }[];
  submission?: string;
} & (
  | { kind: "Citation" | "Catalogue entry" }
  | { kind: "Automated check"; problem: number; verdict: "Verified" | "Partial" }
);

export const references: MathReference[] = [
  {
    slug: "vizing-conjecture-domination-product",
    kind: "Citation",
    title: "Vizing’s domination conjecture",
    source: "Wu and Peng, Remark 4.4",
    url: "https://zenodo.org/records/25073823/files/vizing_domination_above_seven_tenths.pdf#page=9",
    text: "Wu and Peng use my example at p = q = 7/50 and d = 0.6999 to show what their new inequality rules out.",
    detail: "Their preprint reports a general lower bound of 0.7005, up from 0.6985.",
    links: [{ label: "Preprint and certificates", url: "https://doi.org/10.5281/zenodo.25073823" }],
  },
  {
    slug: "dudeney-no-three-in-line-156308",
    kind: "Catalogue entry",
    title: "No three in line",
    source: "Entry 98a",
    url: "https://teorth.github.io/optimizationproblems/constants/98a.html",
    text: "Terence Tao’s catalogue of optimization problems lists my lower bound of 1.5630813 for the asymptotic density.",
    detail: "Tao merged the entry on 12 December 2026. A separate calculation reproduced the mass and line loads. It did not cover the full risk bound or the lifting proofs. Thomas Prellberg later proposed 1.56400215.",
    links: [
      { label: "Merged PR #708", url: "https://github.com/teorth/optimizationproblems/pull/708" },
      { label: "Partial replay", url: "https://github.com/teorth/optimizationproblems/pull/708#issuecomment-7642973199" },
      { label: "Prellberg’s PR #747", url: "https://github.com/teorth/optimizationproblems/pull/747" },
    ],
  },
  {
    slug: "edge-folkman-652",
    kind: "Automated check",
    title: "The 652-vertex Folkman graph",
    problem: 582,
    verdict: "Verified",
    source: "Erdős Problem a Day #582",
    url: "https://erdosproblemaday.com/submission/pfumcn",
    text: "A fresh build of the Lean proof passed. All 42,103 edges matched an independent reconstruction of the graph.",
    detail: "The check covers the bound of 652 in version 2.1. On 8 December, leanchecker replayed the compiled proof. Dhir’s separate preprint gives a smaller graph with 483 vertices.",
    links: [{ label: "Comparison of the three graphs", url: "https://erdosproblemaday.com/day/582-edge-folkman-number-at-most-483-three-new-bounds-checked" }],
  },
  {
    slug: "erdos-minimum-overlap-bound",
    kind: "Automated check",
    title: "Minimum overlap",
    problem: 36,
    verdict: "Partial",
    source: "Erdős Problem a Day #36",
    url: "https://erdosproblemaday.com/submission/d3h5mk",
    text: "Both Lean statements matched the problem. The Python verifier reproduced the bound. The Lean proof was not replayed.",
    detail: "My certificate gives 0.380635951724713. J. P. Samar improved it to 0.38063623 on 7 December.",
    links: [{ label: "History of the bound", url: "https://erdosproblemaday.com/day/36-minimum-overlap-reader-bound-checked-and-the-record-race" }],
  },
  {
    slug: "covering-systems-minimum-modulus-13224",
    kind: "Automated check",
    title: "Distinct covering systems",
    problem: 2,
    verdict: "Partial",
    source: "Erdős Problem a Day #2",
    url: "https://erdosproblemaday.com/submission/y683yv",
    text: "The Lean statement matched the problem, and the C++ check reproduced the cutoff. Only the local build covered the full Lean proof.",
    detail: "The certificate passes at 13,225 and fails at 13,224.",
    submission: "Submitted to the Journal of Automated Reasoning in December 2026.",
    links: [{ label: "Problem statement", url: "https://erdosproblemaday.com/problem/2" }],
  },
];

export const referenceFor = (slug: string) => references.find(item => item.slug === slug);

export function referenceTerms(slug: string) {
  const item = referenceFor(slug);
  if (!item) return "";
  return [
    item.title, item.source, item.kind, item.text, item.detail, item.submission,
    item.kind === "Automated check" ? "EPAD " + item.verdict : "",
    ...(item.links ?? []).map(link => link.label),
  ].join(" ");
}
