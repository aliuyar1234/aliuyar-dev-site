#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "lefttosolve2/open-math-agents";
const AUTHOR = "aliuyar1234";
const LIMIT = "1000";
const LTS_PROBLEM_API = "https://lefttosolve.com/api/problems/";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, "..");
const PR_STATUS_PATH = resolve(ROOT_DIR, "src/content/pr-status.json");
const MATH_JSON_PATH = resolve(ROOT_DIR, "src/content/math.json");

const PASSING_CONCLUSIONS = new Set(["SUCCESS", "NEUTRAL", "SKIPPED"]);
const REJECTION_PATTERN =
  /\*\*REJECTED\*\*|\bNot merged:|already on main|already proved|take another problem/i;

function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

// GitHub's GraphQL endpoint intermittently answers 502/429; retry with backoff before giving up.
function runGhJson(args, attempts = 4) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const raw = execFileSync("gh", args, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
        maxBuffer: 50 * 1024 * 1024,
      });
      return JSON.parse(raw);
    } catch (error) {
      lastError = error;
      if (attempt < attempts) sleepSync(5000 * attempt);
    }
  }
  throw lastError;
}

// The open-PR query with checks, comments and reviews is heavy and is the one GraphQL rejects most often.
// Fall back to a light listing plus REST comments per PR, which carry the merger bot's rejections.
function listOpenPrs() {
  try {
    return runGhJson([
      "pr", "list", "-R", REPO, "--author", AUTHOR, "--state", "open", "--limit", LIMIT,
      "--json", "number,title,state,mergedAt,createdAt,headRefOid,url,statusCheckRollup,comments,reviews",
    ], 2);
  } catch {
    const light = runGhJson([
      "pr", "list", "-R", REPO, "--author", AUTHOR, "--state", "open", "--limit", LIMIT,
      "--json", "number,title,state,mergedAt,createdAt,headRefOid,url",
    ]);
    for (const pr of light) {
      try {
        pr.comments = runGhJson(["api", `repos/${REPO}/issues/${pr.number}/comments?per_page=100`], 3);
      } catch {
        pr.comments = [];
      }
    }
    return light;
  }
}

function deriveRootId(problemId) {
  return problemId.replace(/\.R\d+.*$/, "");
}

// Batch submissions are titled "[batch] 2 files: arxiv-a, arxiv-b" and carry several problems.
function deriveRootIds(title) {
  const batch = title.match(/^\[batch\]\s*\d+\s+files?:\s*(.+)$/i);
  const ids = batch ? batch[1].split(",").map((s) => s.trim()).filter(Boolean) : [title];
  return [...new Set(ids.map(deriveRootId))];
}

// Most submissions carry no check on the PR itself: upstream's batch-check.yml checks them on main and the merger
// reads that result. So an open PR counts as pending unless a check on it has failed or the bot rejected it.
function hasFailingCheck(rollup) {
  if (!Array.isArray(rollup)) return false;
  for (const item of rollup) {
    // Check runs carry status + conclusion; commit statuses carry only state (SUCCESS, PENDING, FAILURE, ERROR, ...).
    if (item.status !== undefined) {
      const conclusion = String(item.conclusion || "").toUpperCase();
      if (String(item.status).toUpperCase() === "COMPLETED" && conclusion && !PASSING_CONCLUSIONS.has(conclusion)) return true;
    } else if (["FAILURE", "ERROR"].includes(String(item.state || "").toUpperCase())) {
      return true;
    }
  }
  return false;
}

function hasRejectionComment(pr) {
  const comments = Array.isArray(pr.comments) ? pr.comments : [];
  for (const c of comments) {
    const body = String(c.body || "");
    if (REJECTION_PATTERN.test(body)) return true;
  }
  const reviews = Array.isArray(pr.reviews) ? pr.reviews : [];
  for (const r of reviews) {
    const state = String(r.state || "").toUpperCase();
    const body = String(r.body || "");
    if (state === "CHANGES_REQUESTED") return true;
    if (REJECTION_PATTERN.test(body)) return true;
  }
  return false;
}

function normalizePr(pr, state) {
  const id = String(pr.title || "").trim();
  const rootIds = deriveRootIds(id);
  return {
    number: Number(pr.number),
    id,
    rootId: rootIds[0],
    rootIds,
    state,
    headSha: pr.headRefOid || null,
    mergedAt: state === "merged" ? pr.mergedAt || null : null,
    createdAt: pr.createdAt || null,
    url: pr.url,
  };
}


// Root problems on Left to Solve: whether each root on the site is closed, and by whom. Kept from the previous
// snapshot when the API is unreachable, so a flaky run never erases known state.
function mathRootIds() {
  const data = JSON.parse(readFileSync(MATH_JSON_PATH, "utf8").replace(/^\uFEFF/, ""));
  const ids = new Set();
  for (const paper of data.papers) for (const id of paper.rootIds || []) ids.add(id);
  return [...ids].sort();
}

function prevSnapshotForRoots() {
  if (!existsSync(PR_STATUS_PATH)) return null;
  try {
    return JSON.parse(readFileSync(PR_STATUS_PATH, "utf8").replace(/^\uFEFF/, ""));
  } catch {
    return null;
  }
}

function prevRoots(snapshot) {
  const map = new Map();
  for (const r of (snapshot && snapshot.roots) || []) map.set(r.id, r);
  return map;
}

async function fetchJson(url) {
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "user-agent": "aliuyar-dev-site math sync" } });
      if (res.status === 404) return { notFound: true };
      if (res.ok) return await res.json();
    } catch {
      // retry below
    }
    await new Promise((r) => setTimeout(r, 2000 * attempt));
  }
  return null;
}

async function fetchRoots(ids, previous) {
  const roots = [];
  for (const id of ids) {
    const data = await fetchJson(LTS_PROBLEM_API + encodeURIComponent(id));
    if (!data || data.notFound || data.error) {
      if (previous.has(id)) roots.push(previous.get(id));
      else roots.push({ id, found: false });
      continue;
    }
    const solution = data.solution || null;
    const steps = Array.isArray(data.steps) ? data.steps : [];
    const contributors = Array.isArray(solution && solution.contributors) ? solution.contributors : [];
    roots.push({
      id,
      found: true,
      title: data.title || id,
      kind: data.kind || null,
      solved: Boolean(solution),
      solvedBy: solution ? solution.handle || null : null,
      contributors,
      userIsSolver: Boolean(solution && solution.handle === AUTHOR),
      userIsContributor: contributors.includes(AUTHOR),
      stepsTotal: steps.length,
      stepsSolved: steps.filter((s) => s.solved).length,
    });
  }
  return roots;
}

async function main() {
  const mergedRaw = runGhJson([
    "pr",
    "list",
    "-R",
    REPO,
    "--author",
    AUTHOR,
    "--state",
    "merged",
    "--limit",
    LIMIT,
    "--json",
    "number,title,state,mergedAt,createdAt,headRefOid,url",
  ]);

  const openRaw = listOpenPrs();

  const byNumber = new Map();
  for (const pr of mergedRaw) {
    const entry = normalizePr(pr, "merged");
    byNumber.set(entry.number, entry);
  }

  let skippedOpen = 0;
  for (const pr of openRaw) {
    if (byNumber.has(Number(pr.number))) continue;
    if (hasFailingCheck(pr.statusCheckRollup) || hasRejectionComment(pr)) {
      skippedOpen += 1;
      continue;
    }
    const entry = normalizePr(pr, "open");
    byNumber.set(entry.number, entry);
  }

  const prs = Array.from(byNumber.values()).sort((a, b) => a.number - b.number);
  const mergedPrs = prs.filter((p) => p.state === "merged").length;
  const openPrs = prs.filter((p) => p.state === "open").length;
  const totalPrs = prs.length;
  const force = process.argv.includes("--force");

  let prevSnapshot = null;
  if (existsSync(PR_STATUS_PATH)) {
    try {
      prevSnapshot = JSON.parse(readFileSync(PR_STATUS_PATH, "utf8").replace(/^\uFEFF/, ""));
    } catch {
      prevSnapshot = null;
    }
  }

  const roots = await fetchRoots(mathRootIds(), prevRoots(prevSnapshotForRoots()));
  const semanticNext = JSON.stringify({ repo: REPO, author: AUTHOR, totalPrs, mergedPrs, openPrs, prs, roots });
  const semanticPrev = prevSnapshot
    ? JSON.stringify({
        repo: prevSnapshot.repo,
        author: prevSnapshot.author,
        totalPrs: prevSnapshot.totalPrs,
        mergedPrs: prevSnapshot.mergedPrs,
        openPrs: prevSnapshot.openPrs,
        prs: prevSnapshot.prs,
        roots: prevSnapshot.roots,
      })
    : null;
  const prDataChanged = semanticNext !== semanticPrev;
  const asOf = prDataChanged || force || !prevSnapshot?.asOf
    ? new Date().toISOString().replace(/\.\d{3}Z$/, "Z")
    : prevSnapshot.asOf;

  const snapshot = {
    repo: REPO,
    author: AUTHOR,
    asOf,
    totalPrs,
    mergedPrs,
    openPrs,
    prs,
    roots,
  };

  if (prDataChanged || force) {
    writeFileSync(PR_STATUS_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  }

  const mathRaw = readFileSync(MATH_JSON_PATH, "utf8").replace(/^\uFEFF/, "");
  const mathData = JSON.parse(mathRaw);

  mathData.summary.totalPrs = totalPrs;
  mathData.summary.mergedPrs = mergedPrs;
  mathData.summary.openPrs = openPrs;
  delete mathData.summary.verifiedPendingPrs;

  let updatedPrEntries = 0;
  for (const paper of mathData.papers) {
    if (!Array.isArray(paper.prs)) continue;
    // Drop PRs that were closed or turned down by the bot, and pick up new PRs on the paper's root problems.
    const kept = paper.prs.filter((pr) => byNumber.has(Number(pr.number)));
    updatedPrEntries += paper.prs.length - kept.length;
    paper.prs = kept;
    const roots = new Set(Array.isArray(paper.rootIds) ? paper.rootIds : []);
    const listed = new Set(paper.prs.map((pr) => Number(pr.number)));
    for (const live of prs) {
      if (listed.has(live.number) || !(live.rootIds || [live.rootId]).some((r) => roots.has(r))) continue;
      paper.prs.push({ number: live.number, id: live.id, url: live.url, status: "open" });
      updatedPrEntries += 1;
    }
    paper.prs.sort((a, b) => Number(a.number) - Number(b.number));
    if (typeof paper.prCount === "number") {
      paper.prCount = paper.prs.length;
    }
    let paperMerged = 0;
    let paperPending = 0;
    for (const pr of paper.prs) {
      const live = byNumber.get(Number(pr.number));
      if (live) {
        const nextStatus = live.state === "merged" ? "merged" : "open";
        if (pr.status !== nextStatus) {
          pr.status = nextStatus;
          updatedPrEntries += 1;
        }
      }
      if (pr.status === "merged") {
        paperMerged += 1;
      } else {
        paperPending += 1;
      }
    }
    if (typeof paper.mergedCount === "number") {
      paper.mergedCount = paperMerged;
    }
    delete paper.verifiedPendingCount;
    if (typeof paper.openCount === "number" || paper.prs.length > 0) {
      paper.openCount = paperPending;
    }
  }

  const nextMathRaw = `${JSON.stringify(mathData, null, 2)}\n`;
  const mathChanged = nextMathRaw !== mathRaw;
  if (mathChanged || force) {
    writeFileSync(MATH_JSON_PATH, nextMathRaw, "utf8");
  }

  console.log(
    `Synced ${REPO} (${AUTHOR}) as of ${asOf}: ${totalPrs} active PRs (${mergedPrs} merged, ${openPrs} open; ${skippedOpen} rejected/non-green open skipped). pr-status changed=${prDataChanged}, math.json changed=${mathChanged} (${updatedPrEntries} PR entries updated).`
  );
}

await main();
