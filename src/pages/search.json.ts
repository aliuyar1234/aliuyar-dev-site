import { highlights, researchHeadings, researchQuestions } from "../lib/highlights";
import { papers } from "../lib/papers";
import { referenceTerms } from "../lib/mathReferences";
import { researchReferenceTerms } from "../lib/researchReferences";
import { collections } from "../lib/mathCollections";
import { mathPapers, paperSubmissions } from "../lib/math";
import { essays } from "../lib/essays";

export function GET() {
  const groups = [
    {label:"Research", path:"research", items:papers},
    {label:"Mathematics", path:"math", items:mathPapers},
    {label:"Writing", path:"articles", items:essays},
  ];
  const entries = groups.flatMap(({label,path,items}) => items.map(p => {
    const prNumbers = "domain" in p ? paperSubmissions(p).map(s => s.number) : [];
    return {
      label, title:p.title, url:`/${path}/${p.slug}/`,
      ...(prNumbers.length ? {prNumbers} : {}),
      terms:[p.slug, ...p.tags, highlights[p.slug]?.title, researchHeadings[p.slug],
        researchQuestions.find(q => q.slug === p.slug)?.title, ...("finding" in p ? [p.finding] : [p.summary]), ...("short" in p ? [p.short,p.doi] : []),
        ...("domain" in p ? [p.domain,p.metric,referenceTerms(p.slug),...prNumbers.map(n => "#"+n)] : [researchReferenceTerms(p.slug)])].join(" "),
    };
  }));
  const archives = collections.map(({label,key,description}) => ({
    label: "Mathematics", title: label, url: `/math/${key}/`, terms: description,
  }));
  return Response.json([...entries,...archives]);
}
