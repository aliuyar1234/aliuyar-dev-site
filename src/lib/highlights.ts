// Plain-language introductions. The full statements and scope stay on the paper pages.
export const highlights: Record<string, {title:string; intro:string}> = {
  "huppert-rho-sigma-solvable": {
    title: "Huppert’s ρ–σ conjecture for finite solvable groups",
    intro: "List every prime that divides an irreducible character degree of a finite solvable group. How many of them can you find in a single degree? At least half, and the symmetric group on four letters shows that this guarantee is sharp.",
  },
  "out-f3-linearity": {
    title: "Linearity of Out(F₃)",
    intro: "Answers Bridson–Vogtmann Question 15 (Problem F36) affirmatively—closing the sole remaining rank since Formanek–Procesi (1992): the index-48 right-Nielsen subgroup embeds into the seven-strand braid group B₇, giving an explicit faithful representation Out(F₃) ↪ B₇⁴⁸ ⋊ S₄₈ ↪ GL₁₀₀₈(ℂ) certified unconditionally across 31 Lean 4 files.",
  },
  "sidon-analyticity-dichotomy": {
    title: "The Sidon–analyticity dichotomy on the integers",
    intro: "Resolves Ben Green’s Problem 96 and the circle case of Bourgain’s 1986 ICM conjecture: every subset E ⊆ ℤ is either a Fourier Sidon set or a set of analyticity, with no growth, density, or regularity hypotheses—verified in Lean 4 with a direct type-checked match against Google DeepMind’s FormalConjectures entry.",
  },
  "eremenko-conjecture-speiser-class": {
    title: "A bounded escaping component for an entire function with four singular values",
    intro: "Disproves Eremenko’s conjecture in the Speiser class 𝒮 (Bergweiler–Rempe Question 7.68): a transcendental entire function with exactly four critical values, no finite asymptotic values, and one escaping critical value has an escaping point whose entire connected component in I(f) stays inside an explicit rectangle—verified across 237 Lean 4 proof modules.",
  },
  "eremenko-conjecture-finite-order": {
    title: "A finite-order entire map with a bounded escaping component",
    intro: "Disproves Eremenko’s conjecture for finite-order entire functions (Bergweiler–Rempe Questions 7.69 and 7.8; answers the finite-order alternative of MRW Question 1.15 affirmatively): an explicit entire function of exact order 8 has a bounded connected component in its escaping set I(f), verified unconditionally across 51 Lean 4 proof modules.",
  },
  "pure-cstar-cu-regular": {
    title: "Purity implies Cuntz semigroup regularity",
    intro: "Does tensoring with the Jiang–Su algebra change which positive elements can be compared? For every separable pure C*-algebra, the natural inclusion preserves and reflects every comparison and reaches every class. This answers Schafhauser–Tikuisis–White Problem LXXVI affirmatively, with a proof verified in Lean 4.",
  },
  "graph-cstar-nuclear-dimension-one": {
    title: "Two colours for graph C*-algebras",
    intro: "Answers Problem LXXXIII of Schafhauser–Tikuisis–White and Question C of Evington–Ng–Sims–White affirmatively: every directed graph C*-algebra C*(E)—of arbitrary cardinality, with sources, sinks, and infinite emitters—has nuclear dimension at most 1 (no graph C*-algebra has dimension 2), verified unconditionally across 159 Lean 4 files.",
  },
  "popa-weak-free-complementation": {
    title: "Weak free complementation in the free group factor",
    intro: "Proves Sorin Popa’s Weak Free Complementation Conjecture (Conjecture 3.2.1 in arXiv:2510.17076): every unital amenable von Neumann subalgebra B ⊆ L(𝔽₂)—including every MASA—admits a freely independent Haar unitary u ∈ L(𝔽₂), verified unconditionally across both contractive-projection and AFD formulations in Lean 4.",
  },
  "diao-linear-ropelength": {
    title: "A linear upper bound for the ropelength of all knots",
    intro: "Every nontrivial tame knot in ℝ³ has ropelength Rop(K) ≤ C · cr(K), sharpening the O(n log⁵ n) bound of Diao–Ernst–Pór–Ziegler to true linear scaling—with a uniform-thickness C¹,¹ representative in an O(n)-volume cube, proved unconditionally across 285 Lean 4 files (36,991 lines).",
  },
  "eremenko-conjecture-class-b": {
    title: "A bounded escaping component in the Eremenko–Lyubich class",
    intro: "Disproves Eremenko’s conjecture in class ℬ (Bergweiler–Rempe Question 7.67; answers Martí-Pete–Rempe–Waterman Question 1.15(a) affirmatively): a transcendental entire function with bounded critical and finite asymptotic values has an escaping point whose entire connected component in I(f) fits inside a 120 × 4 rectangle—verified unconditionally across 35 Lean 4 files and six proof checkers.",
  },
  "eckhardt-wu-conjecture-ii": {
    title: "Finite decomposition rank without polynomial growth",
    intro: "Disproves Eckhardt–Wu Conjecture II (and STW Problem LXXXVI): a finitely generated elementary amenable semidirect product H ⋊_α ℤ of Hall’s universal locally finite group has exponential growth yet satisfies dr C*(G) = 1 via finite-dimensional Rohlin two-towers—proved unconditionally for both C*_λ(G) and every full realization C*(G) across 107 Lean 4 files.",
  },
  "schafhauser-conjecture-4-8": {
    title: "Faithful maps of Cuntz semigroups (Schafhauser’s Conjecture 4.8)",
    intro: "Every separable stably finite complex C*-algebra A—including nonunital and traceless algebras—admits a faithful Cu-morphism Cu(A) → Cu(𝒬ω) into the norm ultrapower of the universal UHF algebra (and into a separable unital AF target), proved unconditionally alongside the unital converse across 76 Lean 4 modules.",
  },
  "nuclear-dimension-o-infinity-stability": {
    title: "Nuclear dimension and O∞-stability of homomorphisms",
    intro: "Answers Problem LXXVII of Schafhauser–Tikuisis–White negatively: a unital embedding of C(𝕋) into a separable unital C*-algebra has nuclear dimension one and every nonzero positive image is properly infinite, yet the circle coordinate alone forces any approximate orthogonal isometries into a corner that admits none—verified unconditionally in Lean 4 across 32 files.",
  },
  "car-embedding-simple-infinite": {
    title: "A unital CAR embedding with a finite projection in a simple infinite C*-algebra",
    intro: "Answers Problem LXVI of Schafhauser–Tikuisis–White affirmatively: a separable unital simple infinite C*-algebra contains a unital copy of the CAR algebra M_{2^∞} whose minimal M₁₆ projection (and all further dyadic subprojections) remains finite—proved via a mod-2 cohomological sign obstruction on products of spheres across 40 Lean 4 files.",
  },
  "order-quarter-disconnected-escaping-set": {
    title: "A disconnected escaping set at order one quarter",
    intro: "Answers Bergweiler–Rempe Question 7.42(a) negatively: a transcendental entire function of exact order 1/4 (< 1/2) admits a closed barrier of nonescaping points with escaping points on both sides, separated by an explicit continuous real function—verified unconditionally across 173 Lean 4 modules (20,860 lines).",
  },
  "order-quarter-escaping-spider-web": {
    title: "An escaping set without a spider’s web at order one quarter",
    intro: "A single transcendental entire function of exact order 1/4 (< 1/2) admits an unbounded connected open set whose orbits return infinitely often to the disk of radius 3—answering Bergweiler–Rempe Question 7.42(b) and (c) negatively and disproving Nicks–Rippon–Stallard Conjecture 3.3 unconditionally across 102 Lean 4 modules.",
  },
  "connected-escaping-set-unbounded-complement": {
    title: "A connected escaping set with a closed ray of oscillating points",
    intro: "Answers Rippon–Stallard Question 10.2 and Bergweiler–Rempe Question 7.55 affirmatively: a transcendental entire function has a connected escaping set I(f) while ℂ \\ I(f) contains a closed embedded ray [0, ∞) of points whose orbits visit arbitrarily large distances and return in one step infinitely often—verified unconditionally in Lean 4 across 55 files and six proof checkers.",
  },
  "connected-fast-escaping-level-no-web": {
    title: "A connected fast escaping level without a spider’s web",
    intro: "Answers Rippon–Stallard Question 10.3(c) and Bergweiler–Rempe Question 7.63 affirmatively: a Baire-category transcendental entire function has a connected fast escaping level A₁(f), yet no bounded open set around zero has its boundary in A₁(f)—verified unconditionally in one self-contained Lean 4 proof file (4,891 lines).",
  },
  "optical-fibers-noncongruent-ends": {
    title: "Optical fibers with noncongruent ends",
    intro: "Two offset smooth half-tori form a body with noncongruent equal-area (15π) annular ends and two disjoint smooth reflecting walls: almost every entering ray exits at the opposite end and almost every interior ray escapes, proved unconditionally from raw Euclidean Lebesgue and spherical measures across 28 Lean 4 files.",
  },
  "baker-conjecture-order-quarter": {
    title: "Counterexample to Baker’s 1981 conjecture at order 1/4",
    intro: "A transcendental entire function of exact order 1/4 (< 1/2) and lower order 0 admits a spatially unbounded escaping Fatou component—refuting the strict form of I. N. Baker’s conjecture unconditionally in Lean 4 under textbook spherical normality across 90 files and six proof checkers.",
  },
  "proper-geodesic-ptolemy-cat0": {
    title: "Proper geodesic Ptolemy spaces are CAT(0)",
    intro: "Every proper geodesic metric space satisfying Ptolemy’s four-point inequality satisfies both Bruhat–Tits midpoint comparison and full Euclidean triangle comparison—settling Miao–Schroeder Question Q unconditionally in Lean 4 across six proof checkers.",
  },
  "steklov-polygons-vs-smooth-domains": {
    title: "Steklov products distinguish all convex polygons from smooth domains",
    intro: "You can hear corners for every convex q-gon (q ≥ 3): normalized Steklov eigenvalue products tend to 1 on smooth simply connected domains yet stay bounded below 1 infinitely often on every convex polygon—proved unconditionally in 86 Lean 4 files for both the Dirichlet-to-Neumann operator and distributional H¹.",
  },
  "cassese-isotropic-morrey-dim14": {
    title: "Disproving Cassese’s Conjecture 1 on isotropic Morrey integrands",
    intro: "In dimension 14, for every exponent 7 < p < 7 + ε, a p-homogeneous rank-one convex integrand invariant under independent left and right SO(14) rotations fails quasiconvexity at zero—proved alongside the sharp p ≤ d/2 threshold in 89 Lean 4 files with zero project constants in the matrix statement.",
  },
  "diestel-grothendieck-bidual": {
    title: "Diestel’s 1973 problem on biduals of Grothendieck spaces",
    intro: "A Grothendieck Banach space need not have a Grothendieck bidual, unconditionally in ZFC over both ℝ and ℂ. An array of shifted ℓ∞ rows with exponentially weighted ultrafilter diagonals yields a norm-one complemented copy of ℓ₁ in both X** and X**/X.",
  },
  "steklov-rigidity-euclidean-triangles": {
    title: "The Steklov spectrum determines every Euclidean triangle",
    intro: "Any two nondegenerate Euclidean triangles with the same H¹ Steklov eigenspace dimensions are congruent. A perimeter-normalized relative inverse Steklov trace separates every collision of the characteristic polynomial, proved unconditionally from Sobolev H¹ in 88 Lean 4 files.",
  },
  "jiang-su-single-commutator": {
    title: "Single commutators in the Jiang–Su algebra 𝒵",
    intro: "Every element of trace zero in the Jiang–Su algebra 𝒵 is a single additive commutator [a, b] = ab − ba, without self-adjointness or normality. An open norm neighborhood around a small-support square-zero element turns orbit approximation into exact equality.",
  },
  "escaping-fast-escaping-components": {
    title: "Global components of the escaping and fast escaping sets",
    intro: "Rippon–Stallard Question 10.1 splits: a disconnected escaping set I(f) always has 2^ℵ₀ global components meeting every neighborhood of ∂I(f), whereas a Laurent-glued entire function gives A(f) exactly ℵ₀ components—both halves proved unconditionally in Lean 4 across six checkers.",
  },
  "steklov-isospectral-different-boundary-laplace-spectra": {
    title: "Steklov isospectral manifolds with different boundary Laplace spectra",
    intro: "The ordinary Steklov spectrum on the entire boundary does not determine the intrinsic boundary Laplace spectrum—answering Girouard–Parnovski–Polterovich–Sher Question 1.11 in dimension ≥ 4 (verified on smooth Riemannian 4-manifolds in Lean 4) and with connected boundaries in dimension ≥ 7.",
  },
  "kim-kusner-torus-knot-instability": {
    title: "Instability of the Kim–Kusner torus knots for Möbius energy",
    intro: "For every coprime pair 3 ≤ p < q, the minimizing Kim–Kusner (p, q)-torus knot has a unique critical radius and strictly negative second variation via smooth ambient isotopies in both S³ and ℝ³—checked purely inside the Lean 4 kernel across 48 files (zero native_decide).",
  },
  "massey-ravichandran-multivariable-carpenter": {
    title: "The multivariable Carpenter theorem in type II₁ factors",
    intro: "For any masa A in any type II₁ factor M—derived directly from textbook tracial factor definitions without separability or finite-spectrum hypotheses—every finite tuple of positive contractions in A is the exact diagonal of a commuting tuple of projections in M, checked across six Lean 4 verifiers.",
  },
  "eremenko-subharmonic-horizontal-sections": {
    title: "Eremenko’s 2008 square problem on subharmonic level sets",
    intro: "Subharmonic functions converging uniformly to Re(z) on the unit square cannot force secondary negative components across every horizontal line: their vertical projection shrinks at rate O(ε log(1/ε)), bounded off a tiny exception by one 1-Lipschitz graph.",
  },
  "coconvex-approximation-critical-index": {
    title: "Coconvex polynomial approximation at the critical index s + 3",
    intro: "Localized Chebyshev curvature corrections and positive polynomial windows settle Kopotun–Leviatan–Shevchuk Open Problem 3 at exponent 4 and starting index s + 3, together with the three-point case of Open Problem 4 with absolute constants.",
  },
  "fixed-point-property-direct-two-sums": {
    title: "Failure of the fixed point property in direct 2-sums",
    intro: "An equivalent renorming X of real c₀ has the full fixed point property on every bounded closed convex subset—independently formalized in Lean—yet X ⊕₂ Y loses it for every infinite-dimensional Banach space Y.",
  },
  "clamped-quotient-ellipsoid": {
    title: "An oblate ellipsoid beating the ball on the clamped quotient",
    intro: "In ℝ³, an explicit equal-volume oblate ellipsoid strictly lowers the clamped quotient Γ_{p,q} below the unit ball near (p, q) = (3, 1), refuting Bucur and Laugesen’s Conjecture 3 even for strictly interior exponents 1 < p, q < ∞.",
  },
  "bernoulli-fourier-frames": {
    title: "Fourier frames for non-spectral Bernoulli convolutions",
    intro: "For a full-measure dense G_δ set of parameters r ∈ (0, 1/3), the fair Bernoulli convolution admits an unweighted integer-scaled Fourier frame despite having no three pairwise orthogonal exponentials—refuting Fu–Song–Wang Conjecture 5.1.",
  },
  "cyclic-tight-triangulations-20m-9": {
    title: "Cyclic tight triangulated 3-manifolds on 20m + 9 vertices",
    intro: "A uniform family of 4m + 1 cyclic facet generators proves Bagchi–Datta–Spreer Conjecture 1.11 for every integer m ≥ 0, with explicit barycentric ℝ³-charts and 𝔽₂-tightness checked end to end in Lean 4.",
  },
  "bagchi-tight-complex-mixed-links": {
    title: "A tight 3-pseudomanifold with spherical and toroidal links",
    intro: "One 13-vertex complex is tight over every field and has five stacked 2-sphere links alongside eight toroidal links—refuting Bagchi’s recognition question (Problem 1.13) in dimension three over every field.",
  },
  "koszmider-ck-finite-powers": {
    title: "Koszmider’s C(K) cube problem and prescribed finite-power periods",
    intro: "For every positive integer d, one zero-dimensional compactification K of ℕ in ZFC satisfies C(K, 𝔽)^m ≅ C(K, 𝔽)^n iff m ≡ n (mod d) simultaneously over ℝ and ℂ. Taking d = 2 realizes the Gowers–Maurey cube phenomenon inside classical C(K) spaces.",
  },
  "directed-double-ray-non-ubiquity": {
    title: "Non-ubiquity of the consistently oriented double ray",
    intro: "A countable, locally finite, one-ended digraph built from alternatingly oriented cyclic grid strips contains arbitrarily many disjoint directed double rays but no infinite family, completing the ubiquity classification of all oriented double rays in zero-Mathlib Lean 4.",
  },
  "shevrin-finitely-presented-nilsemigroups": {
    title: "Shevrin’s questions on finitely presented nilsemigroups",
    intro: "There exists an infinite ordinarily finitely presented semigroup in which every square equals zero (x² = 0), and another nilsemigroup whose elements vanish at arbitrarily high powers with no common finite exponent—both checked in zero-Mathlib Lean 4 across six proof checkers.",
  },
  "binary-abelian-cubes": {
    title: "Binary abelian cubes · Rao–Rosenfeld Question 3",
    intro: "A computable infinite binary word has only finitely many distinct abelian cube factors, all of period below 10,000. A mod-2 parity orbit rules out ordinary binary morphisms of the CCSS word, and a two-bit prefix-parity transducer certified in zero-Mathlib Lean 4 resolves the question.",
  },
  "malcev-multiplication-division-rings": {
    title: "Mal’cev’s question on ring multiplication and division rings",
    intro: "Two finitely generated domains can share the exact same multiplication—and even x ↦ x + 1—while only one embeds in a division ring. The free algebra 𝔽₂⟨X, Y⟩ has a non-embeddable twin whose 4 × 4 diagonal factors through three columns.",
  },
  "smirnov-hopfian-group-rings": {
    title: "Smirnov’s question on Hopfian groups and integral group rings",
    intro: "Even a finitely generated Hopfian group (and separately a residually finite one) can have non-Hopfian group rings R[G] over every nonzero unital ring R—proved unconditionally alongside the exact finite-field and Noetherian converses.",
  },
  "bellamy-single-composant": {
    title: "Bellamy’s 1984 problem on single-composant HI continua",
    intro: "A nonmetrizable, hereditarily indecomposable continuum in ZFC is the strictly increasing union of ω₁ proper metrizable subcontinua—giving exactly one composant (Bellamy Problem 171 / TBE-OP-3989) and, as an immediate corollary, no non-block points.",
  },
  "nevo-petersen-clique-vectors": {
    title: "Nevo–Petersen Problem 6.4 on γ-vectors of flag spheres",
    intro: "An explicit 24-vertex flag boundary of a simplicial 6-polytope has γ = (1, 12, 33, 1), whereas any 12-vertex graph with a unique triangle has at most 32 edges by Mantel’s theorem—refuting Nevo–Petersen Problem 6.4 in zero-Mathlib Lean 4.",
  },
  "hart-van-mill-stone-cech-closures": {
    title: "Hart and van Mill’s 1990 continuum question in ZFC",
    intro: "An explicit closed subspace of [0, 1]^ℝ gives a locally connected continuum in ZFC without the Continuum Hypothesis. Every separable subspace is C*-embedded with Stone–Čech closure, and every infinite compact subset contains βℕ.",
  },
  "arhangelskii-collins-connected-submaximal": {
    title: "Arhangel’skiĭ and Collins’s 1995 question on connected MI-spaces",
    intro: "A connected Tychonoff space of cardinality 𝔠 embeds densely in [0, 1]^(2^𝔠) with every dense subset open—settling Pavlov’s Question 3 (TBE-OP-1372) unconditionally in ZFC while remaining dense and connected after any deletion of fewer than 𝔠 points.",
  },
  "shunkov-locally-finite-products": {
    title: "Shunkov’s problem on locally finite products",
    intro: "A locally finite group that factors as a product of two locally nilpotent subgroups need not be locally soluble. For every prime, one exact product of two p-groups contains every countable locally finite group.",
  },
  "plotkin-ascendant-soluble": {
    title: "Plotkin’s 1969 question on ascendant subgroups",
    intro: "A group generated by ascendant soluble subgroups need not be locally soluble. For every prime, two metabelian ascendant subgroups of sharp length ω + 1 generate a residually-p counterexample.",
  },
  "hartley-complete-locally-finite-groups": {
    title: "Hartley’s 1982 question on complete groups",
    intro: "There exist countably infinite locally finite groups with trivial centre and only inner automorphisms. A binary tree of finite complete groups yields continuum many pairwise nonembeddable examples.",
  },
  "vovsi-irreducible-nil-representations": {
    title: "Vovsi’s nil-representation question · Kourovka 13.17",
    intro: "Over every field of characteristic zero, the free group on two generators admits nontrivial irreducible unipotent representations realizing every nonzero eigenvalue under a single uniform exponent function.",
  },
  "isaacs-equal-partition-nonabelian-component": {
    title: "Isaacs’s partition problem · Kourovka 17.1",
    intro: "The smallest possible group has 19,683 elements, partitioned into 757 subgroups of order 27 with exactly one nonabelian component. Lean 4 also verifies the complete classification for extraspecial 3-groups.",
  },
  "erdos-617-balanced-colouring-cutoff-3200": {
    title: "Erdős–Gyárfás balanced colourings",
    intro: "For every r ≥ 3,200, every r-colouring of the edges of a complete graph on r² + 1 vertices has r + 1 vertices missing a colour, proved end to end in Lean 4.",
  },
  "erdos-szemeredi-three-sunflower-free-capacity": {
    title: "Three-sunflower-free capacity",
    intro: "Weighted erasure patterns on a double chain raise the Erdős–Szemerédi capacity lower bound strictly above 1.57073277, proved self-contained in Lean 4.",
  },
  "dyck-transpositions-cutoff": {
    title: "Cutoff for random transpositions on Dyck paths",
    intro: "Both total variation and relative entropy cut off at ½ n log n with window O(n log log n), proved end to end in Lean 4.",
  },
  "dyck-transpositions-exact-spectral-gap": {
    title: "Exact spectral gap on Dyck paths",
    intro: "The unit-rate transposition Laplacian on 2n-step Dyck paths has smallest positive eigenvalue exactly n for every n ≥ 2.",
  },
  "rooted-binary-tree-ordinary-decks": {
    title: "Reconstructing rooted binary trees from decks",
    intro: "An exact five-step formula determines the minimum deck size R(n) for every leaf count n, with limit points filling [2/3, 5/6].",
  },
  "wilf-inequality-beyond-three-multiplicities": {
    title: "Wilf’s inequality beyond 3m",
    intro: "Extends Eliahou’s c ≤ 3m theorem strictly into depth four: 3600 eL > 10801 m whenever the conductor exceeds 3m.",
  },
  "erdos-szekeres-es7-72": {
    title: "Erdős–Szekeres for convex heptagons",
    intro: "Any 72 points in general position in the plane contain a convex heptagon.",
  },
  "spencer-discrepancy-2833771": {
    title: "Spencer’s discrepancy bound",
    intro: "For an n × n matrix with entries in [−1, 1], the columns can be signed so every row sum has magnitude at most 2.833771√n.",
  },
  "chromatic-number-r3-at-least-10": {
    title: "Coloring three-dimensional space",
    intro: "Lean verifies the lower bound of nine measurable colors. A written argument gives ten.",
  },
  "fourier-entropy-influence-product-spaces": {
    title: "Fourier entropy and influence",
    intro: "A bound for weighted thresholds and for trees of votes on disjoint inputs.",
  },
  "hadamard-maximal-determinant-order-23": {
    title: "Hadamard’s determinant problem",
    intro: "The order-23 construction from 2003 is optimal. There are 14 equivalence classes.",
  },
  "covering-systems-minimum-modulus-13224": {
    title: "Distinct covering systems",
    intro: "In a finite covering system with distinct moduli greater than one, at least one modulus is at most 13,224.",
  },
  "ryser-conjecture-intersecting": {
    title: "Ryser’s conjecture in rank six",
    intro: "Five vertices suffice to meet every edge of an intersecting six-partite, six-uniform hypergraph.",
  },
  "lieb-thirring-3d-constant-113": {
    title: "Lieb–Thirring in three dimensions",
    intro: "An upper bound below 1.13 for the ratio to the semiclassical constant.",
  },
  "ambidextrous-moving-sofa-1652": {
    title: "The ambidextrous moving sofa",
    intro: "A shape that turns both left and right in a unit-width corridor has area at most 1.652.",
  },
  "dudeney-no-three-in-line-156308": {
    title: "No three in line",
    intro: "A sweep by nested ellipses gives a lower bound of 1.56308 for the grid constant.",
  },
  "edge-folkman-652": {
    title: "A 652-vertex Folkman graph",
    intro: "This graph has no complete subgraph on four vertices. Every way of coloring its edges with two colors forces a triangle in a single color.",
  },
  "vizing-conjecture-domination-product": {
    title: "Vizing’s domination conjecture",
    intro: "The domination number of a Cartesian product of graphs is at least 0.6985 times the product of their domination numbers. This improves the earlier factor of two thirds.",
  },
  "haagerup-complex-grothendieck-disproof": {
    title: "Disproving Haagerup’s 1987 conjecture",
    intro: "The complex Grothendieck constant is at most 1.40457. Haagerup’s proposed value, 1.404575934…, lies just above that bound.",
  },
  "total-coloring-delta-plus-four-lean4": {
    title: "Total coloring with Δ + 4 colors",
    intro: "In a finite simple graph of maximum degree Δ, any proper vertex coloring with Δ + 4 colors extends to a total coloring. All vertex colors stay fixed.",
  },
  "rota-basis-conjecture-rank-5": {
    title: "Rota’s basis conjecture in rank five",
    intro: "Write five bases of a rank-five matroid as rows. Each row can be reordered so that every column is also a basis.",
  },
  "fuglede-cyclic-groups-pnm-lean4": {
    title: "Fuglede’s conjecture with one repeated prime",
    intro: "In a finite cyclic group whose order has at most one repeated prime factor, a nonempty set tiles by translation exactly when it has an orthogonal basis of characters.",
  },
  "herzog-schonheim-five-primes": {
    title: "Herzog–Schönheim for up to five primes",
    intro: "Split a finite group into two or more disjoint cosets. If at most five distinct primes divide the group’s order, two of the cosets must have the same size.",
  },
  "marton-pfr-exponent-below-5": {
    title: "Marton’s covering exponent below five",
    intro: "For sets with small doubling in vector spaces over the two-element field, the proof brings the covering exponent down to 4.998086352.",
  },
};

// Readers may remember a heading on the home page instead of the published title.
export const researchHeadings: Record<string, string> = {
  "language-neutral-or-language-specific": "What survives translation?",
  "certipatch": "Patching a frozen model",
  "inside-the-multilingual-transformer": "Where the signal sits in a transformer",
  "criterion-fidelity-in-llm-judges": "Do AI judges follow the rubric?",
  "selective-revocation-and-replay": "Repairing agent memory",
};

export const researchQuestions = [
  {slug: "criterion-fidelity-in-llm-judges", title: "How closely does an AI judge follow a scoring rule?"},
  {slug: "selective-revocation-and-replay", title: "What should an agent forget after an attack?"},
  {slug: "certipatch", title: "How do you check that a model repair worked?"},
];
