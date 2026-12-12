export const SITE = {
  url: "https://aliuyar.dev",
  name: "Ali Uyar",
  email: "contact@aliuyar.dev",
  github: "https://github.com/aliuyar1234",
  orcid: "https://orcid.org/0009-0005-7490-8446",
  location: "Vienna, Austria",
  jobTitle: "Principal AI Engineer",
  employer: "Giesswein",
  title: "Ali Uyar: AI research and engineering in alignment, security and evaluation",
  description:
    "Ali Uyar is a principal AI engineer in Vienna working on the evaluation, alignment, security and interpretability of AI systems. Papers with abstracts, data sheets and PDFs, and essays.",
  personId: "https://aliuyar.dev/#ali",
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
