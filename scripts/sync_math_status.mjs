#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "lefttosolve2/open-math-agents";
const AUTHOR = "aliuyar1234";
const LIMIT = "500";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, "..");
const PR_STATUS_PATH = resolve(ROOT_DIR, "src/content/pr-status.json");
const MATH_JSON_PATH = resolve(ROOT_DIR, "src/content/math.json");

const PASSING_CONCLUSIONS = new Set(["SUCCESS", "NEUTRAL", "SKIPPED"]);
const REJECTION_PATTERN =
  /\*\*REJECTED\*\*|\bNot merged:|already on main|already proved|take another problem/i;

function runGhJson(args) {
  const raw = execFileSync("gh", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 50 * 1024 * 1024,
  });
  return JSON.parse(raw);
}

function deriveRootId(problemId) {
  return problemId.replace(/\.R\d+.*$/, "");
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
  return {
    number: Number(pr.number),
    id,
    rootId: deriveRootId(id),
    state,
    headSha: pr.headRefOid || null,
    mergedAt: state === "merged" ? pr.mergedAt || null : null,
    createdAt: pr.createdAt || null,
    url: pr.url,
  };
}

function main() {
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

  const openRaw = runGhJson([
    "pr",
    "list",
    "-R",
    REPO,
    "--author",
    AUTHOR,
    "--state",
    "open",
    "--limit",
    LIMIT,
    "--json",
    "number,title,state,mergedAt,createdAt,headRefOid,url,statusCheckRollup,comments,reviews",
  ]);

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
    const entry = normalizePr(pr, "pending");
    byNumber.set(entry.number, entry);
  }

  const prs = Array.from(byNumber.values()).sort((a, b) => a.number - b.number);
  const mergedPrs = prs.filter((p) => p.state === "merged").length;
  const pendingPrs = prs.filter((p) => p.state === "pending").length;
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

  const semanticNext = JSON.stringify({ repo: REPO, author: AUTHOR, totalPrs, mergedPrs, pendingPrs, prs });
  const semanticPrev = prevSnapshot
    ? JSON.stringify({
        repo: prevSnapshot.repo,
        author: prevSnapshot.author,
        totalPrs: prevSnapshot.totalPrs,
        mergedPrs: prevSnapshot.mergedPrs,
        pendingPrs: prevSnapshot.pendingPrs,
        prs: prevSnapshot.prs,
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
    pendingPrs,
    prs,
  };

  if (prDataChanged || force) {
    writeFileSync(PR_STATUS_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  }

  const mathRaw = readFileSync(MATH_JSON_PATH, "utf8").replace(/^\uFEFF/, "");
  const mathData = JSON.parse(mathRaw);

  mathData.summary.totalPrs = totalPrs;
  mathData.summary.mergedPrs = mergedPrs;
  mathData.summary.verifiedPendingPrs = pendingPrs;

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
      if (listed.has(live.number) || !roots.has(live.rootId)) continue;
      paper.prs.push({ number: live.number, id: live.id, url: live.url, status: "verified_pending_merge" });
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
        const nextStatus = live.state === "merged" ? "merged" : "verified_pending_merge";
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
    if (typeof paper.verifiedPendingCount === "number") {
      paper.verifiedPendingCount = paperPending;
    }
  }

  const nextMathRaw = `${JSON.stringify(mathData, null, 2)}\n`;
  const mathChanged = nextMathRaw !== mathRaw;
  if (mathChanged || force) {
    writeFileSync(MATH_JSON_PATH, nextMathRaw, "utf8");
  }

  console.log(
    `Synced ${REPO} (${AUTHOR}) as of ${asOf}: ${totalPrs} active PRs (${mergedPrs} merged, ${pendingPrs} pending; ${skippedOpen} rejected/non-green open skipped). pr-status changed=${prDataChanged}, math.json changed=${mathChanged} (${updatedPrEntries} PR entries updated).`
  );
}

main();
