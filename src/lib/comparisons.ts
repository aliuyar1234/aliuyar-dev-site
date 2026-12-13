// Curated HTML, rendered on the corresponding paper pages.
export const comparisons: Record<
  string,
  { result: string; prior: string; note?: string }
> = {
  "herzog-schonheim-five-primes": {
    result: "All finite groups with at most five distinct prime divisors",
    prior: "Two primes and certain triples (Ginosar and Schnabel), simple and symmetric groups (Garonzi and Margolis), solvable groups (Menon)",
  },
  "chromatic-number-r3-at-least-10": {
    result: "Theorem A · m₁(ℝ³) ≤ 0.1241 and χₘ(ℝ³) ≥ 9",
    prior: "m₁(ℝ³) ≤ 0.1532996 (DeCorte, de Oliveira Filho and Vallentin)",
  },
  "hadamard-maximal-determinant-order-23": {
    result: "g(23) = 2²² × 662,671,875",
    prior: "g(23) / 2²² ≤ 679,499,999 (Kawakami, November 2026)",
  },
  "erdos-szekeres-es7-72": {
    result: "33 ≤ ES(7) ≤ 72",
    prior: "ES(7) ≤ 81 (Schroeder, September 2026)",
  },
  "lieb-thirring-3d-constant-113": {
    result: "R₁,₃ < 1.129971171275825 < 1.13",
    prior: "2/√3 ≈ 1.15470054 (Read–Schulz, 2026)",
  },
  "fourier-entropy-influence-product-spaces": {
    result: "ℋ⁺ ≤ (35/4)(D − V) for weighted thresholds",
    prior: "Symmetric thresholds under arbitrary product measures (Shmalo, 2026)",
  },
  "total-coloring-delta-plus-four-lean4": {
    result: "χ″(G) ≤ χ′(G) + 3 ≤ Δ(G) + 4",
    prior: "For sufficiently large Δ, Molloy–Reed (1998) gave Δ + 10<sup>26</sup> and <a class='link' href='https://doi.org/10.5281/zenodo.25016115'>Peng–Wu</a> gave χ′ + 3.",
  },
  "total-coloring-delta-plus-three-large-degree": {
    result: "χ″(G) ≤ Δ(G) + 3 for Δ(G) ≥ 2<sup>10<sup>12</sup></sup>",
    prior: "<a class='link' href='https://doi.org/10.5281/zenodo.25076821'>Peng–Wu</a> gave Δ + 3 for sufficiently large Δ on 11 December 2026.",
  },
  "haagerup-complex-grothendieck-disproof": {
    result: "K<sub>G</sub><sup>ℂ</sup> &le; 1.40457 &lt; &gamma;<sub>&dagger;</sub><sup>&minus;1</sup> (Lean 4) &middot; 1.40095 &lt; K<sub>G</sub><sup>ℂ</sup> &lt; 1.4045024",
    prior: "Haagerup conjectured 1.404575934… in 1987. Heilman, Jones and Malavolta obtained an upper bound of 1.4048986 in 2026.",
  },
  "fuglede-cyclic-groups-pnm-lean4": {
    result: "Spectral ⇔ tile for p<sup>n</sup>m with square-free m coprime to p",
    prior: "Square-free orders (<a class='link' href='https://arxiv.org/abs/2610.02218'>Tan–Zhang, arXiv:2610.02218</a>)",
  },
  "covering-systems-minimum-modulus-13224": {
    result: "min modulus m &le; 13,224 (zero Mathlib)",
    prior: "10<sup>16</sup> (Hough, 2015); 615,999 (BBMST, 2022); 13,999 theorem / 13,278 remark (Dai–Li–Li–Yi, Nov. 2026)",
    note: "EPAD #2 confirmed the exported Lean statement and reproduced the C++ boundary check. They did not rerun the 12,392-module Lean build. Submitted to the Journal of Automated Reasoning.",
  },
  "marton-pfr-exponent-below-5": {
    result: "C<sub>18</sub> &le; 4.9980864 &lt; 5 and c<sub>KL</sub> &lt; 4",
    prior: "12 (GGMT, 2023/2025); 9 (Liao, 2024); 5.2868 (Song & Yue, 2026)",
  },
  "erdos-minimum-overlap-bound": {
    result: "&mu; &ge; 0.380635951724713 (continuous &amp; all finite N)",
    prior: "0.379005 published (White, 2022); 0.3806359419 (Samar, Dec. 2026); later 0.38063623 (Samar, Dec. 7); 0.380927 upper (Haugland, 2016)",
  },
  "rota-basis-conjecture-rank-5": {
    result: "Reorder any five bases so every column is a basis",
    prior: "Rank four and rank five with girth at least four (Kirchweger, Scheucher and Szeider, 2022)",
  },
  "hadwiger-k7-minor-free-7-colorable": {
    result: "χ(G) &le; 7 for graphs with no K<sub>7</sub> minor",
    prior: "Eight colors (Albar and Gonçalves)",
  },
  "edge-folkman-652": {
    result: "F<sub>e</sub>(3,3;4) &le; 652 (zero Mathlib)",
    prior: "786 published (LRX, 2012); 483 preprint (Dhir, Nov. 2026)",
  },
  "tuza-conjecture-below-27-10": {
    result: "τ(G) ≤ 2.6999613 ν(G)",
    prior: "66/23 &approx; 2.8696 (Haxell, 1999); 81/29 &approx; 2.7931 (Hughes, Nov. 2026)",
  },
  "vizing-conjecture-domination-product": {
    result: "γ(G □ H) ≥ (1397/2000) γ(G)γ(H) = 0.6985 γ(G)γ(H)",
    prior: "1/2 (Clark & Suen, 2000); 2/3 (Aliabadi & Krop, 2026)",
  },
  "dudeney-no-three-in-line-156308": {
    result: "C<sub>98</sub> &ge; 276992615/177209344 = 1.5630813&hellip;",
    prior: "Hall–Jackson–Sudbery–Wild (1975) gave 3/2. FYS2026 reported 1.551630 and Prellberg obtained 1.56010135.",
    note: "A sweep by nested ellipses gives the lower bound. On 12 December 2026, teorth/optimizationproblems merged <a class='link' href='https://github.com/teorth/optimizationproblems/pull/708'>PR #708</a>. The independent replay excluded the risk-enclosure and lifting proofs. Prellberg later proposed 1.56400215 in <a class='link' href='https://github.com/teorth/optimizationproblems/pull/747'>PR #747</a>.",
  },
  "spencer-discrepancy-2833771": {
    result: "‖Ae‖∞ ≤ 2.833771√n for every n ≥ 1",
    prior: "<a class='link' href='https://arxiv.org/abs/2609.34471'>Reis–Song (arXiv:2609.34471)</a> gave 2.9992√n + 4 and Iqbal gave 2.899√n uniformly. <a class='link' href='https://airr.science/papers/ARR-2026-7D8DD5VHJA9ZHR9F/'>Eriksson</a> (10 December 2026) reported 2.846√n uniformly and 2.7936√n asymptotically.",
  },
  "ambidextrous-moving-sofa-1652": {
    result: "C<sub>41b</sub> &le; 413/250 = 1.652 (Lean 4)",
    prior: "2.2195 (Baek); 1.732 (Kirschenman, 2026); Romik lower 1.644955",
  },
  "hadwiger-illumination-dimensions-4-to-8": {
    result: "H<sub>4</sub> &le; 92 (Lean 4); 8 records in d = 5..8",
    prior: "H<sub>4</sub> &le; 96 (Prymak & Shepelska, 2020)",
  },
  "ryser-conjecture-intersecting": {
    result: "Intersecting Ryser at r = 6: &tau; &le; 5 (Lean 4)",
    prior: "Tuza (1983) proved the cases r &le; 5.",
  },
  "fractional-chromatic-triangle-free-deg4": {
    result: "&chi;<sub>f</sub>(G) &le; 8018/2323 &lt; 7/2 (Lean 4)",
    prior: "7/2 for &Delta; &le; 4 (Molloy–Reed; Pirot & Sereni, 2021)",
  },
  "caccetta-haggkvist-all-orders": {
    result: "Directed triangle at out-degree 1453/4292 &approx; 0.338537n (Lean 4)",
    prior: "0.3465 (Hladký, Král' & Norin, 2017)",
  },
};
