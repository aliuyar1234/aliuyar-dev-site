import {
  flagshipOriginals, formalizationPapers, leadOriginals, furtherOriginals,
  notesPapers, openProblemPapers, type MathPaper,
} from "./math";

export const collections = [
  {
    key: "papers", label: "Original papers", legacy: "further",
    description: "Preprints by field, with links to proofs, computational checks and archived versions.",
    items: [...leadOriginals, ...furtherOriginals],
  },
  {
    key: "formalizations", label: "Formalizations", legacy: "formalizations",
    description: "Lean 4 proofs of published theorems, including results of Aharoni and Berger, Gromov, and Guth and Katz. The scope ranges from individual steps to complete proofs.",
    items: formalizationPapers,
  },
  {
    key: "open-problems", label: "Open problems", legacy: "open-problems",
    description: "Proofs, special cases and counterexamples for problems listed as open on Left to Solve. Each note states which version of the problem it covers.",
    items: openProblemPapers,
  },
  {
    key: "notes", label: "Notes", legacy: "notes",
    description: "Two collections of partial results, reductions and certified computations in combinatorics, algebra and number theory.",
    items: notesPapers,
  },
];

export const fields = [
  { id: "graphs", name: "Graph theory", domains: ["Graph Theory", "Graph Theory & Ramsey", "Hypergraphs & Extremal"] },
  { id: "combinatorics", name: "Combinatorics", domains: ["Combinatorics", "Combinatorics on Words", "Additive Combinatorics", "Combinatorics & Graph Theory", "Combinatorial Design", "Matroid Theory"] },
  { id: "analysis", name: "Analysis", domains: ["Analysis & PDEs", "Calculus of Variations", "Functional Analysis", "Operator Algebras", "Potential Theory", "Approximation Theory", "Shape Optimization", "Spectral Geometry", "Complex Dynamics", "Harmonic Analysis & Number Theory", "Spectral Theory"] },
  { id: "geometry", name: "Geometry and topology", domains: ["Geometric Topology", "Metric Geometry", "Discrete Geometry", "Convex & Discrete Geometry", "General Topology", "Combinatorial Topology", "Geometric Analysis"] },
  { id: "algebra", name: "Algebra and number theory", domains: ["Ring Theory", "Group Theory", "Semigroup Theory", "Number Theory", "Number Theory & Ramsey"] },
];
export const fieldFor = (p: MathPaper) => fields.find(field => field.domains.includes(p.domain));
export function collectionFor(p: MathPaper) {
  return collections.find(c => c.items.some(item => item.slug === p.slug))!;
}
export function archiveUrl(p: MathPaper) {
  const {key} = collectionFor(p);
  const target = key === "papers" ? fieldFor(p)?.id : key === "formalizations" ? p.scope : null;
  return "/math/" + key + "/" + (target ? "#" + target : "");
}

// Pin links to the statements in the proof sources. The repository link remains
// separate so that readers can also get the latest build instructions.
const bounds = "https://github.com/aliuyar1234/verified-math-bounds/blob/446dcfe64dc98fa6cf2015844a116bbc12b0162e/";
export const theoremLinks: Record<string, string> = {
  "huppert-rho-sigma-solvable": "https://github.com/aliuyar1234/huppert-rho-sigma-solvable-lean4/blob/e2aea8fa1a5bdf7b52ec82febac13dc90d8f1b5a/Audit.lean#L18-L41",
  "out-f3-linearity": "https://github.com/aliuyar1234/out-f3-linearity-lean4/blob/4134ee203d3943865f596e9f15bce18d499f6afa/Audit.lean#L15-L29",
  "sidon-analyticity-dichotomy": "https://github.com/aliuyar1234/sidon-analyticity-dichotomy-lean4/blob/6ce6a3bcc80add82c4ca305fe9ca9890e3cf2658/Audit.lean#L16-L49",
  "eremenko-conjecture-speiser-class": "https://github.com/aliuyar1234/eremenko-conjecture-speiser-class-lean4/blob/5c3ad8ebbc91dc517a8ba91244b1467d1df21418/Audit.lean#L12-L47",
  "eremenko-conjecture-finite-order": "https://github.com/aliuyar1234/eremenko-conjecture-finite-order-lean4/blob/07a7c3a9c73939fc9ae5476ccb30d5af75b95246/Audit.lean#L8-L16",
  "pure-cstar-cu-regular": "https://github.com/aliuyar1234/pure-cstar-cu-regular-lean4/blob/9725790e477cb0efea2b0cd28186e08eb79c5f9e/Audit.lean#L19-L184",
  "graph-cstar-nuclear-dimension-one": "https://github.com/aliuyar1234/graph-cstar-nuclear-dimension-one-lean4/blob/16791e242e0e4529f1a5242efc3c37f4582f19c8/Audit.lean#L25-L90",
  "blackadar-semiprojective-inductive-limit": "https://github.com/aliuyar1234/blackadar-semiprojective-inductive-limit-lean4/blob/5ffd88693798739bf524f1f823a35b55d34e4f89/Audit.lean#L12-L40",
  "amenable-actions-simple-af-algebras": "https://github.com/aliuyar1234/amenable-actions-simple-af-algebras-lean4/blob/5d3e4394e2dc688a6be16d0940d4c97979e74a11/Audit.lean#L25-L77",
  "pure-cstar-k1-bijective": "https://github.com/aliuyar1234/pure-cstar-k1-bijective-lean4/blob/df089564825ba5dbd9d9a6f0afe0dcafef9ddd27/Audit.lean#L22-L105",
  "two-cartans-relative-gamma": "https://github.com/aliuyar1234/two-cartans-relative-gamma-lean4/blob/0474988e1aa634ff617f35dc4ad9c1236f5aba42/Audit.lean#L20-L70",
  "popa-weak-free-complementation": "https://github.com/aliuyar1234/popa-weak-free-complementation-lean4/blob/71a805fd125c87adb1d4c3c00071059eea02468d/Audit.lean#L16-L37",
  "diao-linear-ropelength": "https://github.com/aliuyar1234/diao-linear-ropelength-lean4/blob/2bbc9b91036341971abd0bdb2fed896346fef444/Diao.lean#L203-L208",
  "eremenko-conjecture-class-b": "https://github.com/aliuyar1234/eremenko-conjecture-class-b-lean4/blob/1862e165cb66d14ca3eb7f9c586955c882b9a103/Audit.lean#L3743-L3763",
  "eckhardt-wu-conjecture-ii": "https://github.com/aliuyar1234/eckhardt-wu-conjecture-ii-lean4/blob/ac7b85ff3b59bf5ce78ef59485b618465585c62d/Audit.lean#L12-L73",
  "schafhauser-conjecture-4-8": "https://github.com/aliuyar1234/schafhauser-conjecture-4-8-lean4/blob/c323b143140dae61da730257151be1c39586a49b/Audit.lean#L23-L34",
  "nuclear-dimension-o-infinity-stability": "https://github.com/aliuyar1234/nuclear-dimension-o-infinity-stability-lean4/blob/cb568d66c45b5433ecf0de757ee64e6b9e6ab0d4/Audit.lean#L25-L72",
  "car-embedding-simple-infinite": "https://github.com/aliuyar1234/car-embedding-simple-infinite-lean4/blob/581d47d5a82c236ddfaca920cea69b5bd502c803/Audit.lean#L9-L30",
  "order-quarter-disconnected-escaping-set": "https://github.com/aliuyar1234/order-quarter-disconnected-escaping-set-lean4/blob/4d93a717e0c8f7455577dc3cf83d07f09527166e/Audit.lean#L16-L52",
  "order-quarter-escaping-spider-web": "https://github.com/aliuyar1234/order-quarter-escaping-spider-web-lean4/blob/5efc8edae9c1e3754553d6f06282b081ee445dde/Audit.lean#L16-L32",
  "connected-escaping-set-unbounded-complement": "https://github.com/aliuyar1234/connected-escaping-set-unbounded-complement-lean4/blob/077e6359125ed3ecd9ffc61a843705599fedfb60/Audit.lean#L5553-L5575",
  "connected-fast-escaping-level-no-web": "https://github.com/aliuyar1234/connected-fast-escaping-level-no-web-lean4/blob/d46162fa8da3d386f3d78efe108d185e12d27bcd/Audit.lean#L4875-L4889",
  "optical-fibers-noncongruent-ends": "https://github.com/aliuyar1234/optical-fibers-noncongruent-ends-lean4/blob/6fabf36c3f21e4fd7d1fad9595776126d5a804ac/Audit.lean#L32-L160",
  "baker-conjecture-order-quarter": "https://github.com/aliuyar1234/baker-conjecture-order-quarter-lean4/blob/cfb32252ffc05c61b843074f390dfeeb5bf0e9be/Review.lean#L13-L31",
  "diestel-grothendieck-bidual": "https://github.com/aliuyar1234/diestel-1973-grothendieck-bidual-lean4/blob/650e0f4ec02ae78897b3b9f3616d8a6ef580881d/lean/Bidual.lean#L11-L35",
  "proper-geodesic-ptolemy-cat0": "https://github.com/aliuyar1234/proper-geodesic-ptolemy-cat0-lean4/blob/2a0538322a08f0cf4856a700708bcaffb6afb597/Audit.lean#L47-L62",
  "steklov-rigidity-euclidean-triangles": "https://github.com/aliuyar1234/steklov-rigidity-euclidean-triangles-lean4/blob/d0c760b78f92acb8360dc8020dcfdaf3a3680b6c/TriangleTrace.lean#L127-L133",
  "steklov-polygons-vs-smooth-domains": "https://github.com/aliuyar1234/steklov-polygons-vs-smooth-domains-lean4/blob/3f8ee45c5680dc06bff85ee9ec5ed36d9c73d8bf/Audit.lean#L146-L155",
  "cassese-isotropic-morrey-dim14": "https://github.com/aliuyar1234/cassese-conjecture-1-dim14-lean4/blob/5a540b1872c75764d3fac17a3006c33bc4916d89/lean/Checks/Statement.lean#L19-L31",
  "jiang-su-single-commutator": "https://github.com/aliuyar1234/jiang-su-single-commutator-lean4/blob/bb4493c9456bbbc58239a488ebe034b9b4e26473/SingleCommutator.lean#L45-L83",
  "escaping-fast-escaping-components": "https://github.com/aliuyar1234/escaping-fast-escaping-components-lean4/blob/38e26359a408ed95e754304b35bb88b7f2ba9481/lean/R208A.lean#L19-L76",
  "steklov-isospectral-different-boundary-laplace-spectra": "https://github.com/aliuyar1234/steklov-isospectral-boundary-laplace-lean4/blob/ac00e0b4b4b2e6d967962c6ff85ae00295abd96c/Steklov.lean#L110-L174",
  "kim-kusner-torus-knot-instability": "https://github.com/aliuyar1234/kim-kusner-torus-knot-instability-lean4/blob/65ca35200e1689e3db14f0e46e76ac52a10f79f8/Audit.lean#L11-L55",
  "massey-ravichandran-multivariable-carpenter": "https://github.com/aliuyar1234/massey-ravichandran-multivariable-carpenter-lean4/blob/c89957de03a83c2304f0dfdb9c10fdcde73fecdb/Carpenter.lean#L120-L148",
  "eremenko-subharmonic-horizontal-sections": "https://github.com/aliuyar1234/eremenko-2008-subharmonic-square-lean4/blob/c9b015743bd8795c5cc29a5f33681282539a8ec2/EremenkoSquare.lean#L96-L130",
  "coconvex-approximation-critical-index": "https://github.com/aliuyar1234/kopotun-leviatan-shevchuk-coconvex-lean4/blob/61d675c60e4fba880eab649415c74a757ad084c1/Coconvex.lean#L50-L81",
  "fixed-point-property-direct-two-sums": "https://github.com/aliuyar1234/fixed-point-property-direct-two-sums-lean4/blob/c11075813ef1de16f4eb65af6347fa19de5364dd/Audit.lean#L6-L13",
  "clamped-quotient-ellipsoid": "https://github.com/aliuyar1234/bucur-laugesen-clamped-quotient-lean4/blob/89c3dba1100e72e1fe67cf51d54d203be60a0549/Check.lean#L14-L43",
  "bernoulli-fourier-frames": "https://github.com/aliuyar1234/bernoulli-convolutions-fourier-frames-lean4/blob/fc90e97dfa9b21477acc355d662885223e63f3c3/Interface.lean#L20-L48",
  "cyclic-tight-triangulations-20m-9": "https://github.com/aliuyar1234/bagchi-datta-spreer-cyclic-tight-3-manifolds-lean4/blob/dd7cacb807d91af1c853cea04056b623c611901b/Tight3.lean#L14-L65",
  "bagchi-tight-complex-mixed-links": "https://github.com/aliuyar1234/bagchi-datta-spreer-mixed-links-lean4/blob/3f7faba7ce81844463c89e79480db01153dff0d6/Bagchi.lean#L14-L35",
  "koszmider-ck-finite-powers": "https://github.com/aliuyar1234/koszmider-ck-cube-periods-lean4/blob/700d975660db5e230d040adc82504c02ced35f2d/lean/Cube.lean#L10-L66",
  "smirnov-hopfian-group-rings": "https://github.com/aliuyar1234/dniester-1-134-smirnov-hopfian-group-rings-lean4/blob/efae90429832e9d3f6c0fc0037a137e06a3382fa/Layer/Answer.lean#L63-L81",
  "bellamy-single-composant": "https://github.com/aliuyar1234/bellamy-1984-single-composant-continuum-lean4/blob/50301867ee047c362f2c7b7555b5286364d754d9/Bellamy.lean#L14-L69",
  "nevo-petersen-clique-vectors": "https://github.com/aliuyar1234/nevo-petersen-problem-6-4-flag-sphere-lean4/blob/902b2c5e303966a57da51831d114c127458db4fd/NP.lean#L81-L121",
  "directed-double-ray-non-ubiquity": "https://github.com/aliuyar1234/directed-double-ray-non-ubiquity-lean4/blob/3c1e46c2becd652eb2ab544bb2bfc0a41270c8eb/lean/Main.lean#L5-L65",
  "shevrin-finitely-presented-nilsemigroups": "https://github.com/aliuyar1234/shevrin-finitely-presented-nilsemigroups-lean4/blob/8ed551e79376bf91ac86db4435f4a4d4f453d44c/lean/Proof.lean#L6-L18",
  "binary-abelian-cubes": "https://github.com/aliuyar1234/binary-abelian-cubes-lean4/blob/e3ee03d70b8a670625e9d71e439b65fe27cc7d99/lean/Solution.lean#L17-L31",
  "malcev-multiplication-division-rings": "https://github.com/aliuyar1234/dniester-1-104-malcev-multiplication-lean4/blob/f405c134969de00bd8749dcd74545cdee5768041/Malcev.lean#L20-L26",
  "hart-van-mill-stone-cech-closures": "https://github.com/aliuyar1234/hart-van-mill-249-stone-cech-continua-lean4/blob/4a9883d77b6ba9e69052988f0c76bc4491730754/HartVanMill.lean#L68-L75",
  "arhangelskii-collins-connected-submaximal": "https://github.com/aliuyar1234/arhangelskii-collins-1995-connected-submaximal-lean4/blob/76db420d36a858e797cd24ac1cd82a4ce7292846/ConnectedMI.lean#L21-L80",
  "shunkov-locally-finite-products": "https://github.com/aliuyar1234/kourovka-2-84-shunkov-factorizations-lean4/blob/156a9fc8fc8ff930c7d1690512411a6d51302ef5/Shunkov.lean#L92-L101",
  "plotkin-ascendant-soluble": "https://github.com/aliuyar1234/kourovka-3-44-plotkin-ascendant-lean4/blob/21f43f4295d5fc5aa65d69dee75fb32428d02314/Plotkin/Problem.lean#L30-L40",
  "haagerup-complex-grothendieck-disproof": bounds + "142-complex-grothendieck/lean/Grothendieck/Disproof.lean#L10-L16",
  "hartley-complete-locally-finite-groups": "https://github.com/aliuyar1234/kourovka-8-79-complete-locally-finite-lean4/blob/edcdcd177b734e257ebf598523b9dac9c8613ade/Hartley.lean#L31-L38",
  "total-coloring-delta-plus-four-lean4": bounds + "164-total-coloring-delta-plus-four/lean/Solution.lean#L55-L69",
  "rota-basis-conjecture-rank-5": bounds + "189-rota-basis-conjecture/lean/Rota/RankFive.lean#L10-L11",
  "fuglede-cyclic-groups-pnm-lean4": "https://github.com/aliuyar1234/fuglede-cyclic-pnm-lean4/blob/f37d1a414b28823c9a151c5403edd9ced82377ba/Solution.lean#L16-L19",
  "herzog-schonheim-five-primes": bounds + "192-herzog-schonheim-conjecture/lean/Solution.lean#L192-L200",
  "marton-pfr-exponent-below-5": bounds + "131-marton-pfr-exponent/lean/MartonPFR/Record.lean#L28-L42",
  "vovsi-irreducible-nil-representations": "https://github.com/aliuyar1234/kourovka-13-17-nil-representations-lean4/blob/d7a808874754069bd700acdd4244384392aeeb28/Vovsi.lean#L69-L75",
};

export function relatedMath(paper: MathPaper) {
  const collection = collectionFor(paper);
  const score = (other: MathPaper) => {
    const shared = other.tags.filter(tag => paper.tags.includes(tag) &&
      !/^(?:lean[ -]?4|formal.verification|exact.certificate|open problem|formalization of (?:a )?known result)$/i.test(tag)).length;
    return shared * 5 + (paper.domain === other.domain ? 4 : 0)
      + (fieldFor(paper) && fieldFor(paper) === fieldFor(other) ? 1 : 0);
  };
  return collection.items.filter(p => p.slug !== paper.slug && score(p) > 0)
    .sort((a,b) => score(b) - score(a)).slice(0,3);
}

if (flagshipOriginals.some(p => !theoremLinks[p.slug])) throw Error("Missing featured theorem source");
