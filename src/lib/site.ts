export const SITE = {
  url: "https://aliuyar.dev",
  name: "Ali Uyar",
  email: "contact@aliuyar.dev",
  github: "https://github.com/aliuyar1234",
  orcid: "https://orcid.org/0009-0005-7490-8446",
  location: "Vienna, Austria",
  jobTitle: "Principal AI Engineer",
  employer: "Giesswein",
  title: "Ali Uyar | Principal AI Engineer, AI Research & Mathematics",
  description:
    "Ali Uyar, principal AI engineer in Vienna. Research on language model evaluation, agent security and interpretability, plus mathematical proofs in Lean 4.",
  personId: "https://aliuyar.dev/#ali",
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
