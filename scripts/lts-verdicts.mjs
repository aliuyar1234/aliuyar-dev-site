// A PR can stay open on GitHub after Left to Solve has issued its verdict.
// Use the account's complete open-rejections feed, not its recent activity.
export async function fetchRejections(author, repo, readJson) {
  const endpoint = new URL("https://lefttosolve.com/api/pending");
  endpoint.searchParams.set("handle", author);
  endpoint.searchParams.set("view", "open-rejections");
  const rows = new Map();
  const visited = new Set();
  let total;
  let url = endpoint;
  do {
    if (url.origin !== endpoint.origin || url.pathname !== endpoint.pathname ||
        url.searchParams.get("handle") !== author || url.searchParams.get("view") !== "open-rejections" ||
        visited.has(url.href)) {
      throw new Error("Invalid Left to Solve pagination");
    }
    visited.add(url.href);
    const page = await readJson(url.href);
    if (!page || page.handle !== author || !Array.isArray(page.submissions) ||
        !Number.isSafeInteger(page.total) || page.total < 0 ||
        (total !== undefined && page.total !== total)) {
      throw new Error("Cannot verify Left to Solve rejections. Keeping the last snapshot.");
    }
    total = page.total;
    for (const item of page.submissions) {
      if (item.state !== "rejected" || item.by !== author || !Number.isSafeInteger(item.pr) ||
          item.url !== "https://github.com/" + repo + "/pull/" + item.pr ||
          !item.id || typeof item.id !== "string" || rows.has(item.pr)) {
        throw new Error("Unexpected Left to Solve submission in rejection feed");
      }
      const reason = /^already proved:/i.test(item.reason) ? "replacement" :
        /^already on main:/i.test(item.reason) ? "already-merged" : "other";
      rows.set(item.pr, {
        number: item.pr, id: item.id, rootId: item.id.replace(/\.R\d+.*$/, ""),
        url: item.url, reason,
      });
    }
    if (page.next && (!page.submissions.length || rows.size >= total)) {
      throw new Error("Inconsistent Left to Solve page size");
    }
    url = page.next ? new URL(page.next, endpoint) : null;
  } while (url);
  if (rows.size !== total) throw new Error("Incomplete Left to Solve rejection list");
  return [...rows.values()].sort((a,b) => a.number - b.number);
}

// Never infer a rejection from a failing check. Only explicit verdicts get
// that label, and a later merge always supersedes the earlier verdict.
export function reconcileVerdicts(prs, verdicts) {
  const merged = new Set(prs.filter(p => p.state === "merged").map(p => p.number));
  const rejections = verdicts.filter(r => !merged.has(r.number));
  const rejected = new Set(rejections.map(r => r.number));
  const active = prs.filter(p => !rejected.has(p.number));
  return {
    totalPrs: active.length,
    mergedPrs: merged.size,
    openPrs: active.length - merged.size,
    prs: active,
    rejections,
  };
}

// Keep active counts separate from the rejection history. A batch can
// contribute to multiple papers, but is counted only once in the ledger.
export function updatePapers(mathData, ledger) {
  const { totalPrs, mergedPrs, openPrs, prs } = ledger;
  Object.assign(mathData.summary, { totalPrs, mergedPrs, openPrs });
  delete mathData.summary.verifiedPendingPrs;
  for (const paper of mathData.papers) {
    if (!Array.isArray(paper.prs)) continue;
    const listed = new Set(paper.prs.map(pr => pr.number));
    const roots = new Set(paper.rootIds ?? []);
    paper.prs = prs
      .filter(pr => listed.has(pr.number) || (pr.rootIds ?? [pr.rootId]).some(id => roots.has(id)))
      .map(({number, id, url, state}) => ({ number, id, url, status: state }));
    const merged = paper.prs.filter(pr => pr.status === "merged").length;
    if ("prCount" in paper) paper.prCount = paper.prs.length;
    if ("mergedCount" in paper) paper.mergedCount = merged;
    if ("openCount" in paper || paper.prs.length) paper.openCount = paper.prs.length - merged;
    delete paper.verifiedPendingCount;
  }
}
