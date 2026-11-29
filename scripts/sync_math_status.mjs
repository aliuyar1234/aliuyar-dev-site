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

function isGreenCheckRollup(rollup) {
  if (!Array.isArray(rollup) || rollup.length === 0) return false;
  let hasSuccess = false;
  for (const item of rollup) {
    const status = String(item.status || "").toUpperCase();
    const conclusion = String(item.conclusion || item.state || "").toUpperCase();
    if (status && status !== "COMPLETED") return false;
    if (!PASSING_CONCLUSIONS.has(conclusion)) return false;
    if (conclusion === "SUCCESS") hasSuccess = true;
  }
  return hasSuccess;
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
    if (!isGreenCheckRollup(pr.statusCheckRollup) || hasRejectionComment(pr)) {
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
    if (!Array.isArray(paper.prs) || paper.prs.length === 0) continue;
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
