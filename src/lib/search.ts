export function normalize(text: string) {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
}

// Keep "Erdős #2" distinct from #20, and accept "PR 123" or "PR #123".
export function searchQuery(input: string) {
  const query = normalize(input.trim()).replace(/\bpr\s*#?(\d+)\b/g, "#$1");
  const words = query.split(/\s+/).filter(Boolean);
  const tests = words.map(word => {
    if (!/^#\d+$/.test(word)) return (terms: string) => terms.includes(word);
    const exact = new RegExp(word + "(?![0-9])");
    return (terms: string) => exact.test(terms);
  });
  return {
    words,
    number: Number(query.match(/^#?(\d+)$/)?.[1]),
    matches: (terms: string) => tests.every(test => test(terms)),
  };
}
