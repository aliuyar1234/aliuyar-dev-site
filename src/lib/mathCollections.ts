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
  { id: "analysis", name: "Analysis", domains: ["Analysis & PDEs", "Functional Analysis", "Harmonic Analysis & Number Theory", "Spectral Theory"] },
  { id: "geometry", name: "Geometry", domains: ["Discrete Geometry", "Convex & Discrete Geometry"] },
  { id: "algebra", name: "Algebra and number theory", domains: ["Group Theory", "Number Theory", "Number Theory & Ramsey"] },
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
  "haagerup-complex-grothendieck-disproof": bounds + "142-complex-grothendieck/lean/Grothendieck/Disproof.lean#L10-L16",
  "total-coloring-delta-plus-four-lean4": bounds + "164-total-coloring-delta-plus-four/lean/Solution.lean#L55-L69",
  "rota-basis-conjecture-rank-5": bounds + "189-rota-basis-conjecture/lean/Rota/RankFive.lean#L10-L11",
  "fuglede-cyclic-groups-pnm-lean4": "https://github.com/aliuyar1234/fuglede-cyclic-pnm-lean4/blob/f37d1a414b28823c9a151c5403edd9ced82377ba/Solution.lean#L16-L19",
  "herzog-schonheim-five-primes": bounds + "192-herzog-schonheim-conjecture/lean/Solution.lean#L192-L200",
  "marton-pfr-exponent-below-5": bounds + "131-marton-pfr-exponent/lean/MartonPFR/Record.lean#L28-L42",
};

export const followUps = [
  {
    slug: "vizing-conjecture-domination-product",
    title: "Vizing’s domination conjecture",
    source: "Wu and Peng, Remark 4.4",
    url: "https://zenodo.org/records/25073823/files/vizing_domination_above_seven_tenths.pdf#page=9",
    text: "Wu and Peng use my example at p = q = 7/50 and d = 0.6999 to show what their new inequality rules out. Their preprint raises the general bound from 0.6985 to 0.7005.",
  },
  {
    slug: "edge-folkman-652",
    title: "The 652-vertex Folkman graph",
    source: "Erdős Problem a Day, #582",
    url: "https://erdosproblemaday.com/day/582-edge-folkman-number-at-most-483-three-new-bounds-checked",
    text: "Erdős Problem a Day reconstructed the graph, matched all 42,103 edges and rebuilt the Lean proof from source. The same report covers Dhir’s smaller 483-vertex graph.",
  },
];
export const followUpFor = (slug: string) => followUps.find(item => item.slug === slug);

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
