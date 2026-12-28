import { existsSync, readFileSync, readdirSync } from "node:fs";
import { parse } from "parse5";

const origin = "https://aliuyar.dev";
const pages = new Map();
const errors = new Set();
const references = [];
const math = JSON.parse(readFileSync("src/content/math.json", "utf8")).papers;
const archiveEntries = new Map();
const ledger = JSON.parse(readFileSync("src/content/pr-status.json","utf8"));
const statuses = new Map(ledger.prs.map(pr => [pr.number,pr.state === "merged" ? "merged" : "pending"]));
const merged = ledger.prs.filter(pr => pr.state === "merged").length;
if (statuses.size !== ledger.totalPrs || ledger.mergedPrs !== merged || ledger.openPrs !== statuses.size - merged) {
  errors.add("Left to Solve counts disagree with the ledger");
}
for (const pr of ledger.rejections) {
  if (statuses.has(pr.number)) errors.add("#" + pr.number + " appears in more than one status");
  statuses.set(pr.number, "rejected");
}
const renderedVerdicts = new Map();

const catalogues = new Set(["papers", "formalizations", "open-problems", "notes"].map(key => "/math/" + key + "/"));
const index = JSON.parse(readFileSync("dist/search.json","utf8"));
const searchable = new Set(index.map(item => item.url));
if (index.length !== searchable.size) errors.add("Duplicate search result");
for (const path of searchable) references.push(["search.json", path]);

for (const file of readdirSync("dist", {recursive:true}).filter(f => f.endsWith(".html"))) {
  const path = "/" + file.replace(/index\.html$/, "");
  const ids = new Set();
  pages.set(path, ids);
  let headings = 0, canonical, description;
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(({name,value}) => [name,value]));
    if (attrs.id) ids.add(attrs.id);
    if (node.tagName === "h1") headings++;
    if (attrs["data-verdict"]) {
      const number = Number(attrs.id?.replace(/^pr-/, ""));
      if (statuses.get(number) !== attrs["data-verdict"]) errors.add(path + " wrong verdict for #" + number);
      renderedVerdicts.set(path + "#" + number, attrs["data-verdict"]);
    }
    if (catalogues.has(path) && attrs.class?.split(" ").includes("paper-title-link")) {
      if (archiveEntries.has(attrs.href)) errors.add("Duplicate collection entry " + attrs.href);
      archiveEntries.set(attrs.href, path);
    }
    if (attrs.rel === "canonical") canonical = attrs.href;
    if (attrs.name === "description") description = attrs.content;
    if (attrs.class?.split(" ").includes("drawing")) {
      const svg = node.childNodes?.find(c => c.tagName === "svg");
      if (svg && !svg.childNodes?.some(c => c.tagName)) errors.add(path + " has an empty drawing SVG");
    }
    if (attrs.type === "application/ld+json") JSON.parse(node.childNodes[0].value);
    const target = attrs.href ?? attrs.src ?? (["og:image","citation_pdf_url"].includes(attrs.property ?? attrs.name) ? attrs.content : undefined);
    if (target !== undefined) references.push([path,target]);
    node.childNodes?.forEach(visit);
  }
  visit(parse(readFileSync("dist/"+file,"utf8")));
  if (headings !== 1 || !description) errors.add(path+" needs one h1 and a description");
  if (path !== "/404.html" && canonical !== origin+path) errors.add(path+" canonical mismatch");
  if (/^\/(research|math|articles)\/.+\/$/.test(path) && !searchable.has(path)) errors.add(path+" missing from search");
}
for (const paper of math) {
  const path = "/math/" + paper.slug + "/";
  const key = ["open-problem", "notes"].includes(paper.scope)
    ? (paper.scope === "notes" ? "notes" : "open-problems")
    : paper.kind === "original" ? "papers" : "formalizations";
  if (archiveEntries.get(path) !== "/math/" + key + "/") errors.add(path + " missing from " + key);
  if (!pages.get(path)?.has("cite")) errors.add(path + " missing citation");
  const history = ledger.rejections.filter(pr => paper.rootIds?.includes(pr.rootId));
  for (const pr of [...(paper.prs ?? []), ...history]) {
    if (!renderedVerdicts.has(path + "#" + pr.number)) errors.add(path + " missing verdict for #" + pr.number);
  }
}

for (const [source,href] of references) {
  const url = new URL(href, origin+"/"+source.replace(/^\//,""));
  if (url.origin !== origin) continue;
  const path = decodeURIComponent(url.pathname);
  if (!pages.has(path) && !existsSync("dist"+path)) errors.add(source+" → "+href);
  if (url.hash && pages.has(path) && !pages.get(path).has(decodeURIComponent(url.hash.slice(1)))) errors.add(source+" → "+href);
}
if (errors.size) {
  console.error([...errors].join("\n"));
  process.exitCode = 1;
} else console.log(`Checked ${pages.size} pages and ${index.length} search entries.`);
