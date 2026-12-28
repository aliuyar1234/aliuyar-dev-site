// External references, citations, downstream reuse, catalogue entries, and machine checks.
// Entries are maintained individually with explicit scope notes; none implies human peer review.
export type MathReference = {
  slug: string;
  title: string;
  source: string;
  url: string;
  text: string;
  detail: string;
  featured?: boolean;
  checked?: string;
  links?: { label: string; url: string }[];
  submission?: string;
} & (
  | {
      kind:
        | "Reference"
        | "Citation"
        | "Reuse"
        | "Catalogue entry"
        | "Registry"
        | "Under review";
    }
  | { kind: "Automated check"; problem: number; verdict: "Verified" | "Partial" }
);

export const references: MathReference[] = [
  // Featured external references & downstream reuse (R01–R07, R09–R10; R08 is under Automated checks)
  {
    slug: "fuglede-cyclic-groups-pnm-lean4",
    kind: "Reference",
    featured: true,
    checked: "28 Dec 2026",
    title: "Fuglede’s conjecture on cyclic groups",
    source: "Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/FugledesConjecture.html",
    text: "Wolfram MathWorld names my cyclic-group theorems for one repeated prime, fixed-cardinality reduction, and the conditional two-repeated-prime extension, linking the Palomar registry record.",
    detail: "Downstream, PaqBRC (Hexagon 2612.09341v1) directly imports FugledeCyclic modules for a three-prime extension, and cyclic-density PR #3094 reuses Proposition 7. Covers these finite cyclic cases only; machine registry verification is not peer review.",
    links: [
      { label: "Palomar record", url: "https://data.palomar-registry.org/entries/PALOMAR-2026-12-13-000046-v1.json" },
      { label: "PaqBRC three-prime reuse", url: "https://hexagonmath.org/2612.09341v1" },
      { label: "PaqBRC Lean imports", url: "https://github.com/kbtit25/fuglede-paqbr-lean/blob/75731abd80706f54d989ae868f599d38d5710e08/PaqBRC/PaqbrBatch87A3.lean#L154-L186" },
      { label: "Cyclic-density PR #3094", url: "https://github.com/1337isnot1337/solved-conjectures/pull/3094" },
    ],
  },
  {
    slug: "herzog-schonheim-five-primes",
    kind: "Reference",
    featured: true,
    checked: "28 Dec 2026",
    title: "Herzog–Schönheim conjecture (≤ 5 primes)",
    source: "Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/Herzog-SchonheimConjecture.html",
    text: "Wolfram MathWorld cites Theorem 94 for finite groups with at most five distinct prime divisors and Corollary 94.1 on finite quotients of minimal counterexamples, noting Palomar verification.",
    detail: "Covers the restricted five-prime theorem rather than the full Herzog–Schönheim conjecture. Palomar records machine verification, not human refereeing.",
    links: [
      { label: "Palomar record", url: "https://data.palomar-registry.org/entries/PALOMAR-2026-12-15-000048-v1.json" },
    ],
  },
  {
    slug: "bruin-fokkink-ostrowski-records-lean4",
    kind: "Citation",
    featured: true,
    checked: "28 Dec 2026",
    title: "Bruin–Fokkink deterministic random walks",
    source: "Fokkink, arXiv:2612.33655",
    url: "https://arxiv.org/html/2612.33655v2#S1.SS2",
    text: "Robbert Fokkink (TU Delft), one of the original conjecturers, cites my Lean 4 proof of the Bruin–Fokkink question and links this site in §1.2.",
    detail: "Recognition of the formal proof in related work; the citation does not report an independent Lean replay and distinguishes eventual periodicity from pure periodicity.",
  },
  {
    slug: "lonely-runner-universal-gap",
    kind: "Citation",
    featured: true,
    checked: "28 Dec 2026",
    title: "Lonely runner universal gap",
    source: "Peng, arXiv:2612.20846",
    url: "https://arxiv.org/html/2612.20846v1#S1.SS1",
    text: "Fei Peng (Georgia Tech) cites my explicit universal gap involving 1/(2¹¹⁷ − 1) and its Lean formalization in §1.1 and reference 17.",
    detail: "Prior-work scholarly citation (DOI 10.5281/zenodo.24852175); does not report an independent Lean rebuild.",
  },
  {
    slug: "marton-pfr-exponent-below-5",
    kind: "Reuse",
    featured: true,
    checked: "28 Dec 2026",
    title: "Marton’s PFR covering exponent",
    source: "Houlberg & Tao 18a",
    url: "https://teorth.github.io/optimizationproblems/constants/18a.html",
    text: "Anders Houlberg adapts my underlying Lean library alongside Rahim Iqbal’s certificate contributions to reach 4.97893775—registered in Palomar and listed unstarred in Terence Tao’s catalogue.",
    detail: "My original 4.998086352 entry remains starred in Tao’s catalogue 18a; Iqbal (PR #676), Nakul Tiruviluamala (PR #1100), and aSleepyTree (PR #1477) reuse my r5_cert.py row semantics, and Chen (Hexagon 2612.01907v2) cites the product argument. The improved bounds belong to those downstream authors.",
    links: [
      { label: "Houlberg attribution", url: "https://github.com/joangorting/ainders-marton-pfr-18a-palomar/blob/1ce7856a63ea6acc79ea9768cf1a170930609ede/ATTRIBUTION.md" },
      { label: "Houlberg Palomar record", url: "https://data.palomar-registry.org/entries/PALOMAR-2026-12-22-000138-v1.json" },
      { label: "Iqbal PR #676", url: "https://github.com/teorth/optimizationproblems/pull/676" },
      { label: "Tiruviluamala PR #1100", url: "https://github.com/teorth/optimizationproblems/pull/1100" },
      { label: "aSleepyTree PR #1477", url: "https://github.com/teorth/optimizationproblems/pull/1477" },
    ],
  },
  {
    slug: "erdos-szekeres-es7-72",
    kind: "Reuse",
    featured: true,
    checked: "28 Dec 2026",
    title: "Convex heptagons ES(7)",
    source: "Grenfell et al. (ES(7) ≤ 56)",
    url: "https://hexagonmath.org/pdf/2612.09518v1#page=17",
    text: "Carlos Rey González (69) and Mack Grenfell et al. (63 → 60 → 58 → 56) build directly on my 72-point work, explicitly identifying T24 and Y12 as my formulas and citing our public inputs for residual bounds 44, 42, and 40.",
    detail: "A companion six-cup paper (Hexagon 2612.07752v2, p. 8) also credits my and Rey González’s public work. The tighter 69–56 upper bounds belong to the downstream authors and are not wholly Lean-formalized or peer-reviewed.",
    links: [
      { label: "Rey González (69)", url: "https://doi.org/10.5281/zenodo.25603488" },
      { label: "Grenfell et al. (63)", url: "https://hexagonmath.org/pdf/2612.08083v1#page=54" },
      { label: "Six-cup acknowledgment", url: "https://hexagonmath.org/pdf/2612.07752v2#page=8" },
    ],
  },
  {
    slug: "maxwell-conjecture-three-charges-lean4",
    kind: "Citation",
    featured: true,
    checked: "28 Dec 2026",
    title: "Maxwell’s conjecture for three charges",
    source: "Moran & Cordella, arXiv:2612.22234",
    url: "https://arxiv.org/html/2612.22234v1",
    text: "Sean Moran and Francesco Cordella (ENEA) cite my Lean 4 proof of the noncollinear Coulomb case under nondegeneracy in their introduction and reference 12.",
    detail: "Related-work citation linking this site’s PDF; their paper proves a positive-Riesz result by a different method without the nondegeneracy hypothesis.",
  },
  {
    slug: "polya-dirichlet-eigenvalue-bounds",
    kind: "Reuse",
    featured: true,
    checked: "28 Dec 2026",
    title: "Universal Dirichlet eigenvalue bounds",
    source: "Blanchi, Hexagon 2612.03012",
    url: "https://hexagonmath.org/pdf/2612.03012v2#page=4",
    text: "Luca Blanchi adapts my signed-measure approach in Eq. (9) to obtain refined universal lower-bound constants in dimensions 2 through 10 (0.7645 in 2D vs. my earlier 0.7253).",
    detail: "Method citation and claimed downstream constant improvement; not independently replayed.",
  },

  // Further scholarly citations, catalogues, registries, and open reviews
  {
    slug: "vizing-conjecture-domination-product",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Vizing’s domination conjecture",
    source: "Wu & Peng, Remark 4.4",
    url: "https://zenodo.org/records/25073823/files/vizing_domination_above_seven_tenths.pdf#page=9",
    text: "Wu and Peng use my example at p = q = 7/50 and d = 0.6999 to show what their new inequality rules out.",
    detail: "Their preprint reports a general lower bound of 0.7005, up from 0.6985.",
    links: [{ label: "Preprint and certificates", url: "https://doi.org/10.5281/zenodo.25073823" }],
  },
  {
    slug: "haagerup-complex-grothendieck-disproof",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Complex Grothendieck constant",
    source: "Bene & Vértesi (HUN-REN)",
    url: "https://hexagonmath.org/pdf/2612.04502v1#page=2",
    text: "Erika Bene and Tamás Vértesi cite my unrestricted complex Grothendieck upper bound and certificates on p. 2 (refs. 34–35).",
    detail: "Their order-two exact proof does not depend on my unrestricted bound.",
  },
  {
    slug: "dudeney-no-three-in-line-156308",
    kind: "Catalogue entry",
    checked: "28 Dec 2026",
    title: "No three in line",
    source: "Tao catalogue 98a",
    url: "https://teorth.github.io/optimizationproblems/constants/98a.html",
    text: "Terence Tao’s catalogue of optimization problems lists my changing-ellipse lower bound of 1.5630813 (starred historical entry).",
    detail: "Merged on 12 December 2026; a partial check reproduced mass and line loads without replaying the asymptotic lifting proofs. Thomas Prellberg later proposed 1.56400215.",
    links: [
      { label: "Merged PR #708", url: "https://github.com/teorth/optimizationproblems/pull/708" },
      { label: "Partial replay", url: "https://github.com/teorth/optimizationproblems/pull/708#issuecomment-7642973199" },
      { label: "Prellberg’s PR #747", url: "https://github.com/teorth/optimizationproblems/pull/747" },
    ],
  },
  {
    slug: "real-grothendieck-constant-bounds",
    kind: "Reuse",
    checked: "28 Dec 2026",
    title: "Real Grothendieck constant",
    source: "Tao catalogue 10a",
    url: "https://teorth.github.io/optimizationproblems/constants/10a.html",
    text: "Terence Tao’s catalogue 10a records Gu (PR #815) using refined versions of my integer-fibre bounds and Kawane (PR #877) reusing upstream one-variable Max-Cut fibres.",
    detail: "Separate stronger downstream entries; does not constitute independent verification of all my bounds.",
    links: [
      { label: "Gu PR #815", url: "https://github.com/teorth/optimizationproblems/pull/815" },
      { label: "Kawane PR #877", url: "https://github.com/teorth/optimizationproblems/pull/877" },
    ],
  },
  {
    slug: "erdos-szemeredi-three-sunflower-free-capacity",
    kind: "Catalogue entry",
    checked: "28 Dec 2026",
    title: "Three-sunflower-free capacity",
    source: "Tao catalogue 49a",
    url: "https://teorth.github.io/optimizationproblems/constants/49a.html",
    text: "Listed in Terence Tao’s catalogue 49a (> 1.57073277, starred) via weighted erasures and opposite-port chains; Kamieth later improves the construction to > 1.57075037.",
    detail: "Local Lean and finite-witness checks do not constitute an independent replay of the full lifting argument.",
    links: [{ label: "PR #869", url: "https://github.com/teorth/optimizationproblems/pull/869" }],
  },
  {
    slug: "erdos-617-balanced-colouring-cutoff-3200",
    kind: "Catalogue entry",
    checked: "28 Dec 2026",
    title: "Erdős–Gyárfás balanced-coloring cutoff",
    source: "Tao catalogue 101a",
    url: "https://teorth.github.io/optimizationproblems/constants/101a.html",
    text: "Terence Tao’s catalogue 101a records my cutoff of 3,200 ([Uya617a]) as a starred historical entry.",
    detail: "Subsequently surpassed by later catalogue entries.",
  },
  {
    slug: "total-coloring-delta-plus-four-lean4",
    kind: "Registry",
    checked: "28 Dec 2026",
    title: "Total coloring with Δ + 4 colors",
    source: "Palomar registry",
    url: "https://data.palomar-registry.org/entries/PALOMAR-2026-12-14-000014-v1.json",
    text: "Palomar registry record PALOMAR-2026-12-14-000014v1 verifies five declarations of the deterministic Δ + 4 total-coloring theorem.",
    detail: "Machine registry verification only (not human peer review); Behzad’s Δ + 2 conjecture remains separate.",
  },
  {
    slug: "fourier-entropy-influence-product-spaces",
    kind: "Registry",
    checked: "28 Dec 2026",
    title: "Fourier entropy–influence (product spaces)",
    source: "Palomar registry",
    url: "https://data.palomar-registry.org/entries/PALOMAR-2026-12-14-000062-v1.json",
    text: "Palomar registry record PALOMAR-2026-12-14-000062v1 covers five declarations on biased-vote, disjoint-input tree, and spectral-superset cases.",
    detail: "Separately, Continuable Intelligence PR #162 acknowledges the sharper 35/4 weighted-threshold inequality in a review branch. Neither record is a complete proof of FEI or main-branch acceptance.",
    links: [
      { label: "Continuable Intelligence PR #162", url: "https://github.com/continuable-intelligence/continuable-intelligence-mathematical-results/pull/162" },
    ],
  },
  {
    slug: "manickam-miklos-singhi",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Manickam–Miklós–Singhi conjecture",
    source: "Petkov, Hexagon 2612.01626",
    url: "https://hexagonmath.org/pdf/2612.01626v1#page=2",
    text: "Samuil Petkov compares three of my Lean results (k = 8, n ≥ 3k², and n ≥ 46,982k) in Table 1 and reference 13.",
    detail: "Contextual prior-work comparison in a preprint reaching n ≥ 10k.",
  },
  {
    slug: "ramsey-multiplicity-lean4",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Ramsey multiplicity for K₄ and K₅",
    source: "Eriksson, AIRR v2",
    url: "https://airr.science/papers/ARR-2026-2C4QWMJXCK971VNZ/versions/v2/",
    text: "Lluis Eriksson credits my K₄ and K₅ Ramsey multiplicity upper bounds (0.0301389941 and 0.0016487794) in reference 15 of the corrected v2 record.",
    detail: "Prior-work citation; AIRR screening is not peer review.",
  },
  {
    slug: "tuza-conjecture-split-graphs",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Tuza’s conjecture for split graphs",
    source: "Meng & Liu, Hexagon 2612.03486",
    url: "https://hexagonmath.org/2612.03486v1",
    text: "Yilong Meng and Kailin Liu cite this site’s Tuza split-graph work in reference 7.",
    detail: "Bibliographic citation; no direct proof dependency established.",
  },
  {
    slug: "antimagic-edge-graceful-trees",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Antimagic and edge-graceful trees",
    source: "Ulyanov, Hexagon 2612.03432",
    url: "https://hexagonmath.org/pdf/2612.03432v3#page=2",
    text: "Nikolay Ulyanov contextualizes my results on trees with at most four degree-two vertices, odd-order edge-gracefulness, and antimagic labelings on p. 2.",
    detail: "Contextual literature citation (DOI 10.5281/zenodo.24765090).",
  },
  {
    slug: "landau-bloch-constant-0515",
    kind: "Citation",
    checked: "28 Dec 2026",
    title: "Landau–Bloch constant",
    source: "Choi, Hexagon 2612.09281",
    url: "https://hexagonmath.org/pdf/2612.09281v1#page=2",
    text: "Choi compares my certified 0.51525 lower bound with a newer claimed bound of 0.5395 on p. 2.",
    detail: "Prior-work comparison; no direct code reuse.",
  },
  {
    slug: "erdos-787-beker-lean4",
    kind: "Reuse",
    checked: "28 Dec 2026",
    title: "Beker’s sum-free subset bound (#787)",
    source: "EPAD #787 (Gnitiev)",
    url: "https://erdosproblemaday.com/day/787-one-thirteenth-lower-bound-lean-checked",
    text: "Erdős Problem a Day reports that Denis Gnitiev reused parts of my Beker formalization in his Lean-checked 1/13 lower-bound proof.",
    detail: "The sharper θ < 1/13 exponent belongs to Gnitiev; the classical Beker route yields θ < 1/68 and the full problem stays open.",
  },
  {
    slug: "ordinal-ramsey-erdos-118-591-lean4",
    kind: "Reuse",
    checked: "28 Dec 2026",
    title: "Ordinal Ramsey theory (#118 / #591)",
    source: "EPAD #592",
    url: "https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt",
    text: "Erdős Problem a Day notes that Joaquín Sanchez Foschiatti’s finite model for #592 drew on my formal work and Plasma AI, and links my related #118/#591 proofs at ω^(ω²).",
    detail: "The verified #592 classification belongs to Foschiatti (and independently Enrique Gil Cañete); the #118/#591 proofs themselves were not reviewed in that report.",
  },
  {
    slug: "erdos-643-hypergraph-turan-lean4",
    kind: "Reference",
    checked: "28 Dec 2026",
    title: "Generalized 4-cycles Turán number (#643)",
    source: "Erdős Problems AI",
    url: "https://erdosproblems.ai/wiki/library/set_systems/uyar_2026_exact_turan_number_generalized_4_cycles_erdos_problem_643",
    text: "Listed in the Erdős Problems AI library digest as a Lean formalization of Huang–Ma–Yang Theorem 1.2 (fixed t ≥ 4, large n).",
    detail: "External catalogue entry; source inspected without an independent build, and the extremal theorem is previously known.",
  },
  {
    slug: "plotkin-ascendant-soluble",
    kind: "Under review",
    checked: "28 Dec 2026",
    title: "Plotkin’s ascendant soluble problem",
    source: "Formal Conjectures PR #12200",
    url: "https://github.com/google-deepmind/formal-conjectures/pull/12200",
    text: "In an open Google DeepMind Formal Conjectures PR for Kourovka 3.44, a reviewer identified my counterexample and the contributor updated the draft category and DOI citation.",
    detail: "Open pull request as of 28 December 2026; neither maintainer acceptance nor independent kernel replay is established.",
  },
  {
    slug: "diao-linear-ropelength",
    kind: "Under review",
    checked: "28 Dec 2026",
    title: "Linear ropelength of tame knots",
    source: "Formal Conjectures PR #11494",
    url: "https://github.com/google-deepmind/formal-conjectures/pull/11494#pullrequestreview-6519461841",
    text: "In an open Google DeepMind Formal Conjectures review, a reviewer flagged my linear ropelength proof for maintainer evaluation against the proposed positive-reach C² formulation.",
    detail: "Open review discussion as of 28 December 2026; a precise bridge to the C² positive-reach formulation has not been formalized and no acceptance is claimed.",
  },

  // Automated checks (Erdős Problem a Day)
  {
    slug: "edge-folkman-652",
    kind: "Automated check",
    checked: "28 Dec 2026",
    title: "The 652-vertex Folkman graph",
    problem: 582,
    verdict: "Verified",
    source: "Erdős Problem a Day #582",
    url: "https://erdosproblemaday.com/day/582-edge-folkman-number-at-most-483-three-new-bounds-checked",
    text: "Fresh author-proof build (460 jobs, commit 266cabb) and leanchecker replay passed on 8 December; all 42,103 edges matched an independent reconstruction with tampering control.",
    detail: "Covers the 652 construction in version 2.1 (three standard axioms). Dhir’s earlier preprint gives a smaller graph on 483 vertices; automated external checking is not human peer review.",
    links: [{ label: "Submission record", url: "https://erdosproblemaday.com/submission/pfumcn" }],
  },
  {
    slug: "erdos-minimum-overlap-bound",
    kind: "Automated check",
    checked: "28 Dec 2026",
    title: "Minimum overlap",
    problem: 36,
    verdict: "Partial",
    source: "Erdős Problem a Day #36",
    url: "https://erdosproblemaday.com/day/36-minimum-overlap-reader-bound-checked-and-the-record-race",
    text: "Independent report reproduced the historical exact lower bound 0.380635951724713 and rejected the next 15-digit value; the full Lean proof and binding leaf were not replayed.",
    detail: "J. P. Samar improved the bound to 0.38063623 on 7 December.",
    links: [{ label: "Submission d3h5mk", url: "https://erdosproblemaday.com/submission/d3h5mk" }],
  },
  {
    slug: "covering-systems-minimum-modulus-13224",
    kind: "Automated check",
    checked: "28 Dec 2026",
    title: "Distinct covering systems",
    problem: 2,
    verdict: "Partial",
    source: "Erdős Problem a Day #2",
    url: "https://erdosproblemaday.com/submission/y683yv",
    text: "The Lean statement matched and the C++ verifier reproduced the 13,224 cutoff; also listed (starred) in Terence Tao’s catalogue 90a, where Iqbal later lists 13,199.",
    detail: "Only the local build covered the full Lean proof; external replay was limited to the statement and numerical cutoff.",
    submission: "Submitted to the Journal of Automated Reasoning in December 2026.",
    links: [
      { label: "Tao catalogue 90a", url: "https://teorth.github.io/optimizationproblems/constants/90a.html" },
      { label: "Problem statement", url: "https://erdosproblemaday.com/problem/2" },
    ],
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
