#!/usr/bin/env node
// Renders the 1200x630 Open Graph images into public/og/ with headless Chrome.
// Run after content or figure changes: npm run og
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "public", "og");
const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FONT = pathToFileURL(join(ROOT, "node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-standard-normal.woff2"));
const ISO_CSS = readFileSync(join(ROOT, "src/figures/kit/iso.css"), "utf8");

const research = JSON.parse(readFileSync(join(ROOT, "src/content/research.json"), "utf8"));
const writing = JSON.parse(readFileSync(join(ROOT, "src/content/writing.json"), "utf8"));
const math = JSON.parse(readFileSync(join(ROOT, "src/content/math.json"), "utf8"));
const mathPapers = math.papers || [];
const THEMES = { evaluation: "Evaluation and verification", agents: "Agent safety and security", repair: "Repairing frozen models", interpretability: "Inside the model", beyond: "Cell biology" };
const FOLDERS = { "criterion-fidelity-in-llm-judges": "criterion-fidelity", "selective-revocation-and-replay": "selective-revocation" };

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function figureSvg(slug) {
  if (!slug) return "";
  const art = join(ROOT, "src/figures", slug, "art.mjs");
  if (!existsSync(art)) return "";
  const { render } = await import(pathToFileURL(art));
  const html = render().html;
  // The plate's own svg only: legend keys after it are svgs too, and plates may nest svgs.
  const start = html.indexOf("<svg");
  if (start < 0) return "";
  const tag = /<svg\b|<\/svg>/g;
  tag.lastIndex = start;
  for (let depth = 0, m; (m = tag.exec(html)); ) {
    depth += m[0] === "</svg>" ? -1 : 1;
    if (depth === 0) {
      // Plates style their own parts in figure.css, scoped under .fig-<slug>.
      const css = join(ROOT, "src/figures", slug, "figure.css");
      const style = existsSync(css) ? `<style>${readFileSync(css, "utf8")}</style>` : "";
      return `${style}<div class="plate fig-${slug}">${html.slice(start, tag.lastIndex)}</div>`;
    }
  }
  return "";
}

function page({ kicker, title, foot, figure, size }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Mona;src:url(${FONT}) format("woff2");font-weight:200 900;font-stretch:75% 125%}
${ISO_CSS}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;background:#0b0b0b;overflow:hidden}
body{font-family:Mona,sans-serif;color:#a6a6a6;display:grid;grid-template-columns:${figure ? "640px 1fr" : "1fr"};padding:64px 72px;gap:24px}
.text{display:flex;flex-direction:column;justify-content:space-between;height:100%}
.mark{color:#ededed;font-size:28px;font-weight:680;font-stretch:118%}
.kicker{font-size:24px;margin-bottom:22px}
h1{color:#ededed;font-size:${size}px;line-height:1.04;font-weight:620;font-stretch:110%;letter-spacing:-0.025em}
.foot{font-size:24px}
.fig{display:grid;place-items:center;margin:-40px -48px -40px 0}
.fig .plate{width:520px}.fig .plate>svg{width:100%;height:auto}
</style></head><body class="iso"><div class="text"><div class="mark">Ali Uyar</div><div><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1></div><p class="foot">${esc(foot)}</p></div>${figure ? `<div class="fig">${figure}</div>` : ""}</body></html>`;
}

const fit = (title, figure) => {
  const n = title.length;
  if (figure) return n > 90 ? 40 : n > 60 ? 46 : 56;
  return n > 110 ? 50 : n > 70 ? 58 : 72;
};

const jobs = [];
const flagship = await figureSvg("language-neutral-or-language-specific");
jobs.push({ out: "default.png", kicker: "Principal AI Engineer, Vienna", title: "Research on AI alignment, security and evaluation.", foot: "aliuyar.dev", figure: flagship });
jobs.push({ out: "research.png", kicker: "Research", title: "Papers on AI evaluation, alignment, security and interpretability.", foot: "aliuyar.dev/research", figure: "" });
for (const p of research) {
  const figure = await figureSvg(FOLDERS[p.slug] ?? p.slug);
  jobs.push({ out: `research/${p.slug}.png`, kicker: THEMES[p.theme], title: p.title, foot: "aliuyar.dev/research", figure });
}
for (const a of writing) jobs.push({ out: `articles/${a.slug}.png`, kicker: "Writing", title: a.title, foot: "aliuyar.dev/articles", figure: "" });
const adjImgUrl = pathToFileURL(join(ROOT, "public/figures/folkman-652-adj-dark.png")).href;
const folkmanCardFig = `<div style="display:grid;place-items:center;border:1px solid #232323;border-radius:4px;padding:10px;background:#131313"><img src="${adjImgUrl}" width="420" height="420" style="width:420px;height:420px;image-rendering:pixelated;display:block" /></div>`;

jobs.push({
  out: "math.png",
  kicker: "Mathematics and Lean 4",
  title: "Combinatorial bounds, Lean 4 proofs on Left to Solve, and research notes",
  foot: "aliuyar.dev/math",
  figure: folkmanCardFig,
});
for (const mp of mathPapers) {
  const kicker = mp.scope === "notes" ? `Notes / ${mp.domain}` : mp.scope === "open-problem" ? `Open-problem submission / ${mp.domain}` : mp.kind === "original" ? `Mathematics / ${mp.domain}` : `Lean 4 formalization / ${mp.domain}`;
  const fig = mp.slug === "edge-folkman-652" ? folkmanCardFig : "";
  jobs.push({ out: `math/${mp.slug}.png`, kicker, title: mp.title, foot: "aliuyar.dev/math", figure: fig });
}

const onlyMath = process.argv.includes("--math-only");
const onlyHeroMath = process.argv.includes("--math-hero");
const activeJobs = onlyHeroMath
  ? jobs.filter((j) => j.out === "math.png" || j.out === "math/edge-folkman-652.png")
  : onlyMath
    ? jobs.filter((j) => j.out === "math.png" || j.out.startsWith("math/"))
    : jobs;
const tmp = mkdtempSync(join(tmpdir(), "og-"));
for (const job of activeJobs) {
  const html = join(tmp, "page.html");
  writeFileSync(html, page({ ...job, size: fit(job.title, job.figure) }));
  const out = join(OUT, job.out);
  mkdirSync(join(out, ".."), { recursive: true });
  const args = ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=1500", `--screenshot=${out}`, pathToFileURL(html).href];
  // Headless Chrome is occasionally killed on large plates; a retry gets through.
  for (let attempt = 1; ; attempt++) {
    try {
      execFileSync(CHROME, args, { stdio: "ignore" });
      break;
    } catch (err) {
      if (attempt === 3) throw err;
    }
  }
  console.log("og", job.out);
}
rmSync(tmp, { recursive: true, force: true });
