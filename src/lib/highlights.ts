// Plain-language introductions. The full statements and scope stay on the paper pages.
export const highlights: Record<string, {title:string; intro:string}> = {
  "haagerup-complex-grothendieck-disproof": {
    title: "Disproving Haagerup’s 1987 conjecture",
    intro: "Haagerup proposed an exact value for the complex Grothendieck constant. A proof in Lean puts the constant at or below 1.40457, strictly below his proposed value.",
  },
  "total-coloring-delta-plus-four-lean4": {
    title: "Total coloring with Δ + 4 colors",
    intro: "Every finite simple graph can be colored on both vertices and edges with four more colors than its maximum degree. Any proper vertex coloring from that palette can stay in place.",
  },
  "rota-basis-conjecture-rank-5": {
    title: "Rota’s basis conjecture in rank five",
    intro: "Take any five bases of a rank-five matroid and write them as rows. You can always rearrange each row so that every column is also a basis.",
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
    title: "A covering exponent below five",
    intro: "For sets with small doubling in vector spaces over the two-element field, the exponent in Marton’s covering theorem can be taken strictly below five.",
  },
};

// Readers may remember a heading on the home page instead of the published title.
export const researchHeadings: Record<string, string> = {
  "language-neutral-or-language-specific": "What survives translation?",
  "inside-the-multilingual-transformer": "Where the signal sits in a transformer",
  "criterion-fidelity-in-llm-judges": "When a judge ignores the rubric",
  "selective-revocation-and-replay": "Repairing an agent’s memory",
};

export const researchQuestions = [
  {slug: "criterion-fidelity-in-llm-judges", title: "How closely does an AI judge follow a scoring rule?"},
  {slug: "selective-revocation-and-replay", title: "What should an agent forget after an attack?"},
  {slug: "certipatch", title: "How do you check that a model repair worked?"},
];
