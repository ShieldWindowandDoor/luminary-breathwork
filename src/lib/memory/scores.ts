const KEY = "lum-memory-bests-v1";

export type MemoryId = "span" | "nback" | "names" | "words" | "grid" | "pairs" | "palace";

export type MemoryBests = Record<MemoryId, number>;

const empty: MemoryBests = { span: 0, nback: 0, names: 0, words: 0, grid: 0, pairs: 0, palace: 0 };

export function loadMemoryBests(): MemoryBests {
  if (typeof window === "undefined") return empty;
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return empty;
  }
}

export function saveMemoryBest(id: MemoryId, score: number) {
  const next = loadMemoryBests();
  if (score > next[id]) {
    next[id] = score;
    localStorage.setItem(KEY, JSON.stringify(next));
  }
  return next;
}
