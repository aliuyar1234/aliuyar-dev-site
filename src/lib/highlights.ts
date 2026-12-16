// Plain-language introductions. The full statements and scope stay on the paper pages.
export const highlights: Record<string, {title:string; intro:string}> = {
  "shunkov-locally-finite-products": {
    title: "Shunkov’s problem on locally finite products",
    intro: "A locally finite group that factors as a product of two locally nilpotent subgroups need not be locally soluble. For every prime, one exact product of two p-groups contains every countable locally finite group.",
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
