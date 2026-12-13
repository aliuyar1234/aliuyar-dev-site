import test from "node:test";
import assert from "node:assert/strict";
import { fetchRejections, reconcileVerdicts, updatePapers } from "./lts-verdicts.mjs";

const author = "test-author";
const repo = "test/repo";
const url = n => "https://github.com/" + repo + "/pull/" + n;
const row = pr => ({
  pr, id:"AlspachConjecture.alspach_conjecture.R1.H" + pr, by:author,
  url:url(pr), state:"rejected", reason:"already proved: a proof is on main",
});
const page = (numbers, next = null, total = numbers.length) => ({
  handle:author, total, submissions:numbers.map(row), next,
});
const pending = n => ({
  number:n, id:row(n).id, rootId:"AlspachConjecture.alspach_conjecture",
  url:url(n), state:"open",
});

test("Alspach rejections stay out of pending even when GitHub still lists them as open", async () => {
  const ids = [107019, 107114, 107705, 155795];
  const next = "/api/pending?handle=test-author&view=open-rejections&page=2";
  const rejections = await fetchRejections(author, repo, async url =>
    url.endsWith("page=2") ? page(ids.slice(2),null,4) : page(ids.slice(0,2),next,4));
  const open = ids.map(pending);
  const ledger = reconcileVerdicts([...open,pending(113120)],rejections);
  assert.deepEqual(ledger.rejections.map(r => r.number), ids);
  assert.deepEqual(ledger.prs.map(p => p.number), [113120]);
  assert.equal(ledger.openPrs, 1);
  const paper = { rootIds:[open[0].rootId], prs:open, prCount:4, openCount:4, mergedCount:0 };
  const data = {summary:{}, papers:[paper]};
  updatePapers(data, ledger);
  assert.deepEqual(paper.prs.map(p => p.number), [113120]);
  assert.equal(paper.openCount, 1);
  assert.equal(paper.prCount, 1);
  const once = structuredClone(data);
  updatePapers(data, ledger);
  assert.deepEqual(data, once);
});

test("a confirmed merge takes priority over an older rejection", async () => {
  const rejections = await fetchRejections(author, repo, async () => page([2]));
  const ledger = reconcileVerdicts([{...pending(2),state:"merged"}],rejections);
  assert.equal(ledger.mergedPrs,1);
  assert.equal(ledger.rejections.length,0);
  assert.equal(ledger.openPrs,0);
});

test("a single batch contributes to both papers but counts only once", () => {
  const ledger = reconcileVerdicts([{...pending(3),rootIds:["a","b"]}],[]);
  const data = {summary:{},papers:["a","b"].map(id => ({rootIds:[id],prs:[]}))};
  updatePapers(data,ledger);
  assert.equal(data.summary.totalPrs,1);
  assert.deepEqual(data.papers.map(p => p.prs.length),[1,1]);
});

test("invalid or incomplete snapshots cannot turn rejected submissions back into pending ones", async () => {
  for (const value of [
    null, {notFound:true}, {...page([1]),handle:"other"}, page([1],null,3), page([1,1]),
    page([1],"https://example.com/api/pending?view=open-rejections&handle=test-author",2),
    {...page([1]),submissions:[{...row(1),state:"accepted"}]},
    {...page([1]),submissions:[{...row(1),url:url(99)}]},
  ]) {
    await assert.rejects(() => fetchRejections(author,repo,async () => value));
  }
  assert.deepEqual(await fetchRejections(author,repo,async () => page([])),[]);
});
