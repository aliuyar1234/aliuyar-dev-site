import { useMemo, useState } from "react";
import type { MathKind, MathPaper } from "../lib/math";

interface Props {
  papers: MathPaper[];
  domains: string[];
}

type KindFilter = "all" | MathKind;

export default function MathArchive({ papers, domains }: Props) {
  const [kind, setKind] = useState<KindFilter>("all");
  const [domain, setDomain] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const origCount = useMemo(() => papers.filter((p) => p.kind === "original").length, [papers]);
  const formCount = useMemo(() => papers.filter((p) => p.kind === "formalization").length, [papers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return papers.filter((p) => {
      if (kind !== "all" && p.kind !== kind) return false;
      if (domain !== "all" && p.domain !== domain) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.short,
        p.domain,
        p.finding,
        p.metric,
        p.originalTheorem ?? "",
        p.verificationBadge,
        ...(p.tags ?? []),
        ...(p.rootIds ?? []),
        ...(p.prs?.map((pr) => `#${pr.number} ${pr.id}`) ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [papers, kind, domain, query]);

  return (
    <div className="ma-root">
      <div className="ma-controls">
        <div className="ma-tabs" role="tablist" aria-label="Filter by work type">
          <button
            type="button"
            role="tab"
            aria-selected={kind === "all"}
            className={`ma-tab ${kind === "all" ? "is-active" : ""}`}
            onClick={() => setKind("all")}
          >
            <span>All papers</span>
            <span className="ma-count num">{papers.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={kind === "original"}
            className={`ma-tab ${kind === "original" ? "is-active" : ""}`}
            onClick={() => setKind("original")}
          >
            <span>Original research &amp; bounds</span>
            <span className="ma-count num">{origCount}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={kind === "formalization"}
            className={`ma-tab ${kind === "formalization" ? "is-active" : ""}`}
            onClick={() => setKind("formalization")}
          >
            <span>Landmark Lean 4 formalizations</span>
            <span className="ma-count num">{formCount}</span>
          </button>
        </div>

        <label className="ma-search">
          <span className="sr-only">Search mathematics papers</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by theorem, Erdos number, author, PR..."
            aria-label="Filter mathematics papers"
          />
        </label>
      </div>

      <div className="ma-domains" aria-label="Filter by mathematical field">
        <button
          type="button"
          className={`ma-chip ${domain === "all" ? "is-active" : ""}`}
          onClick={() => setDomain("all")}
        >
          All fields
        </button>
        {domains.map((d) => (
          <button
            key={d}
            type="button"
            className={`ma-chip ${domain === d ? "is-active" : ""}`}
            onClick={() => setDomain(d)}
          >
            {d}
          </button>
        ))}
      </div>

      <p className="ma-status small muted num">
        Showing {filtered.length} of {papers.length} verified manuscripts
        {query.trim() ? ` matching "${query.trim()}"` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="ma-empty">
          <p className="strong">No manuscripts match the current filter.</p>
          <button
            type="button"
            className="ma-reset"
            onClick={() => {
              setKind("all");
              setDomain("all");
              setQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ol className="ma-rows">
          {filtered.map((p) => (
            <li key={p.slug} className={`ma-row ${p.featured ? "is-featured" : ""}`}>
              <div className="ma-main">
                <div className="ma-kicker small">
                  <span className={`ma-badge ${p.kind === "original" ? "is-original" : "is-form"}`}>
                    <span className="ma-dot" aria-hidden="true" />
                    {p.verificationBadge}
                  </span>
                  <span className="muted">{p.domain}</span>
                  {p.originalTheorem && <span className="muted">Ref: {p.originalTheorem}</span>}
                </div>
                <h3 className="ma-title">
                  <a href={`/math/${p.slug}/`}>{p.title}</a>
                </h3>
                <p className="ma-finding">{p.finding}</p>
                <div className="ma-meta-line mono">
                  <span>{p.metric}</span>
                  {p.leanLines > 0 && <span>{p.leanLines.toLocaleString("en-US")} Lean lines</span>}
                  {p.prCount && p.prCount > 0 ? (
                    <span>
                      {p.prCount} {p.prCount === 1 ? "PR" : "PRs"}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="ma-actions small">
                <a className="ma-act-primary" href={p.pdfUrl}>
                  PDF
                </a>
                <a className="ma-act" href={`/math/${p.slug}/`}>
                  Abstract
                </a>
                <a className="ma-act" href={p.codeUrl} target="_blank" rel="noreferrer">
                  Lean 4
                </a>
                {p.prs && p.prs.length > 0 && (
                  <a className="ma-act" href={p.prs[0].url} target="_blank" rel="noreferrer">
                    PR #{p.prs[0].number}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
