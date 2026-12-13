import { existsSync, readFileSync, readdirSync } from "node:fs";
import { parse } from "parse5";

const origin = "https://aliuyar.dev";
const pages = new Map();
const errors = new Set();
const references = [];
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
    if (attrs.rel === "canonical") canonical = attrs.href;
    if (attrs.name === "description") description = attrs.content;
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
