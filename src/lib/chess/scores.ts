const KEY = "lum-chess-drill-bests-v1";

export type DrillId = "color" | "home" | "knight" | "bishop" | "recall" | "find";

export type Bests = Record<DrillId, number>;

export function loadBests(): Bests {
  const empty: Bests = { color: 0, home: 0, knight: 0, bishop: 0, recall: 0, find: 0 };
  if (typeof window === "undefined") return empty;
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return empty;
  }
}

export function saveBest(id: DrillId, score: number) {
  const next = loadBests();
  if (score > next[id]) {
    next[id] = score;
    localStorage.setItem(KEY, JSON.stringify(next));
  }
  return next;
}
