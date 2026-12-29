#!/usr/bin/env node
// Renders the 1200x630 Open Graph images into public/og/ with headless Chrome.
// Run after content or figure changes: npm run og
import { lines } from "../src/lib/thread-lines.mjs";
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

function page({ kicker, title, foot, figure, size, out }) {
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
${out === "math/pure-cstar-k1-bijective.png" ? "h1{line-height:1.16;text-wrap:balance}" : ""}
.foot{font-size:24px}
.fig{display:grid;place-items:center;margin:-40px -48px -40px 0}
.fig .plate{width:520px}.fig .plate>svg{width:100%;height:auto}
${out === "default.png" ? `
body { position:relative }
.text { position:relative; z-index:1; justify-content:flex-end; align-items:flex-start }
.mark { font-size:42px; letter-spacing:-.03em; position:absolute; top:0 }
.kicker { margin-bottom:16px; }
h1 { font-size:62px; line-height:1.08; font-weight:550; letter-spacing:-.035em; max-width:790px; font-stretch:104%; text-wrap:balance; }
.foot { margin-top:42px; }
svg { position:absolute; top:-28px; left:0; width:100%; height:440px; color:#ededed; mask-image:radial-gradient(ellipse 75% 100% at 15% 100%,transparent 42%,black 92%) }
` : ""}
</style></head><body class="iso">${out === "default.png" ? lines : ""}<div class="text"><div class="mark">Ali Uyar</div><div><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1></div><p class="foot">${esc(foot)}</p></div>${figure ? `<div class="fig">${figure}</div>` : ""}</body></html>`;
}

const fit = (title, figure) => {
  const n = title.length;
  if (figure) return n > 90 ? 40 : n > 60 ? 46 : 56;
  return n > 110 ? 50 : n > 70 ? 58 : 72;
};

const jobs = [];
jobs.push({ out: "default.png", kicker: "Principal AI Engineer, Vienna", title: "AI research and formal mathematics", foot: "aliuyar.dev", figure: "" });
jobs.push({ out: "research.png", kicker: "Research", title: "Papers on AI evaluation, alignment, security and interpretability.", foot: "aliuyar.dev/research", figure: "" });
for (const p of research) {
  const figure = await figureSvg(FOLDERS[p.slug] ?? p.slug);
  jobs.push({ out: `research/${p.slug}.png`, kicker: THEMES[p.theme], title: p.title, foot: "aliuyar.dev/research", figure });
}
for (const a of writing) jobs.push({ out: `articles/${a.slug}.png`, kicker: "Writing", title: a.title, foot: "aliuyar.dev/articles", figure: "" });
const adjImgUrl = pathToFileURL(join(ROOT, "public/figures/folkman-652-adj-dark.png")).href;
const folkmanCardFig = `<div style="display:grid;place-items:center;border:1px solid #232323;border-radius:4px;padding:10px;background:#131313"><img src="${adjImgUrl}" width="420" height="420" style="width:420px;height:420px;image-rendering:pixelated;display:block" /></div>`;
const haagerupCardFig = `<div style="border:1px solid #232323;border-radius:4px;padding:20px 22px;background:#131313;width:460px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace">
  <div style="font-size:12px;letter-spacing:0.08em;color:#8a8a8a;margin-bottom:10px">COMPLEX GROTHENDIECK CONSTANT K_G^C</div>
  <svg viewBox="0 0 416 270" width="416" height="270" style="display:block">
    <rect x="44" y="168" width="356" height="68" fill="#52c48c" opacity="0.09" />
    <line x1="44" y1="24" x2="44" y2="236" stroke="#333" stroke-width="1" />
    <line x1="44" y1="236" x2="400" y2="236" stroke="#333" stroke-width="1" />
    <line x1="44" y1="168" x2="400" y2="168" stroke="#d49c46" stroke-width="1.5" stroke-dasharray="5 4" />
    <text x="50" y="160" fill="#d49c46" font-size="10.5" font-weight="600">HAAGERUP (1987) · 1.4045759</text>
    <path d="M 70 42 L 154 47 L 234 128 L 298 162" fill="none" stroke="#ededed" stroke-width="2" />
    <path d="M 298 162 L 342 174 L 382 214" fill="none" stroke="#52c48c" stroke-width="2.8" />
    <circle cx="70" cy="42" r="4" fill="#ededed" />
    <text x="70" y="30" fill="#ededed" font-size="11" text-anchor="middle">1.404909</text>
    <text x="70" y="254" fill="#8a8a8a" font-size="11" text-anchor="middle">1987</text>
    <circle cx="154" cy="47" r="4" fill="#ededed" />
    <text x="154" y="34" fill="#a6a6a6" font-size="11" text-anchor="middle">1.404899</text>
    <text x="154" y="254" fill="#8a8a8a" font-size="11" text-anchor="middle">Sep '26</text>
    <circle cx="234" cy="128" r="3.5" fill="#ededed" />
    <circle cx="298" cy="162" r="3.5" fill="#ededed" />
    <circle cx="342" cy="174" r="3.8" fill="#52c48c" />
    <circle cx="382" cy="214" r="8" fill="none" stroke="#52c48c" stroke-width="1.2" opacity="0.5" />
    <circle cx="382" cy="214" r="4.5" fill="#52c48c" />
    <text x="372" y="220" fill="#52c48c" font-size="12" font-weight="700" text-anchor="end">1.4045024</text>
    <text x="382" y="254" fill="#52c48c" font-size="11" font-weight="600" text-anchor="middle">Dec '26</text>
  </svg>
  <div style="display:flex;justify-content:space-between;border-top:1px solid #232323;padding-top:10px;margin-top:8px;font-size:12px;color:#a6a6a6">
    <span>Margin: <strong style="color:#52c48c">&gt; 7.35 &times; 10<sup>&minus;5</sup></strong></span>
    <span>Lean 4 disproof + exact GMP</span>
  </div>
</div>`;

jobs.push({
  out: "math.png",
  kicker: "Mathematics and Lean 4",
  title: "Disproofs, exact bounds, and Lean 4 proofs across analysis, number theory, and combinatorics",
  foot: "aliuyar.dev/math",
  figure: haagerupCardFig,
});
for (const mp of mathPapers) {
  const kicker = mp.slug === "chromatic-number-r3-at-least-10"
    ? "Density bound in Lean 4.35.0 · Written proof for ten colors"
    : mp.slug === "rota-basis-conjecture-rank-5"
      ? "Matroid theory / Lean 4.35.0"
      : mp.slug === "erdos-szekeres-es7-72"
        ? "Discrete geometry / Lean 4.35.0"
        : mp.scope === "notes" ? `Notes / ${mp.domain}` : mp.scope === "open-problem" ? `Open-problem submission / ${mp.domain}` : mp.kind === "original" ? `Mathematics / ${mp.domain}` : `Lean 4 formalization / ${mp.domain}`;
  const fig =
    mp.slug === "haagerup-complex-grothendieck-disproof"
      ? haagerupCardFig
      : mp.slug === "edge-folkman-652"
        ? folkmanCardFig
        : "";
  jobs.push({ out: `math/${mp.slug}.png`, kicker, title: mp.title, foot: "aliuyar.dev/math", figure: fig });
}

const onlyMath = process.argv.includes("--math-only");
const onlyHeroMath = process.argv.includes("--math-hero");
const slugArg = process.argv.find((a) => a.startsWith("--slug="))?.slice("--slug=".length);
const activeJobs = slugArg
  ? jobs.filter((j) => j.out === `${slugArg}.png` || j.out.endsWith(`/${slugArg}.png`))
  : onlyHeroMath
    ? jobs.filter((j) => j.out === "math.png" || j.out === "math/haagerup-complex-grothendieck-disproof.png" || j.out === "math/edge-folkman-652.png")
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
