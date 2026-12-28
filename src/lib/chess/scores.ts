const KEY = "lum-chess-drill-bests-v1";

export type DrillId =
  | "color"
  | "home"
  | "find"
  | "knight"
  | "bishop"
  | "rook"
  | "queen"
  | "king"
  | "pawn"
  | "recall"
  | "rebuild";

export type Bests = Record<DrillId, number>;

export const EMPTY_BESTS: Bests = {
  color: 0,
  home: 0,
  find: 0,
  knight: 0,
  bishop: 0,
  rook: 0,
  queen: 0,
  king: 0,
  pawn: 0,
  recall: 0,
  rebuild: 0,
};

export function loadBests(): Bests {
  if (typeof window === "undefined") return { ...EMPTY_BESTS };
  try {
    return { ...EMPTY_BESTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { ...EMPTY_BESTS };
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
