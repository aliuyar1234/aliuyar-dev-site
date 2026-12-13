import { highlights, researchHeadings, researchQuestions } from "../lib/highlights";
import { papers } from "../lib/papers";
import { collections, followUpFor } from "../lib/mathCollections";
import { mathPapers } from "../lib/math";
import { essays } from "../lib/essays";

export function GET() {
  const groups = [
    {label:"Research", path:"research", items:papers},
    {label:"Mathematics", path:"math", items:mathPapers},
    {label:"Writing", path:"articles", items:essays},
  ];
  const entries = groups.flatMap(({label,path,items}) => items.map(p => ({
    label, title:p.title, url:`/${path}/${p.slug}/`,
    terms:[p.slug, ...p.tags, highlights[p.slug]?.title, researchHeadings[p.slug],
      researchQuestions.find(q => q.slug === p.slug)?.title, ...("finding" in p ? [p.finding] : [p.summary]), ...("short" in p ? [p.short,p.doi] : []),
      ...("domain" in p ? [p.domain,p.metric,followUpFor(p.slug)?.source,followUpFor(p.slug)?.text] : [])].join(" ")
  })));
  const archives = collections.map(({label,key,description}) => ({
    label: "Mathematics", title: label, url: `/math/${key}/`, terms: description,
  }));
  return Response.json([...entries,...archives]);
}
