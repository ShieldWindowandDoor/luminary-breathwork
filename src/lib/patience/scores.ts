const KEY = "lum-patience-bests-v1";

export type PatienceId = "still" | "trace" | "clock" | "star" | "pot" | "garden" | "cards";
export type PatienceBests = Record<PatienceId, number>;

const empty: PatienceBests = { still: 0, trace: 0, clock: 0, star: 0, pot: 0, garden: 0, cards: 0 };

export function loadPatienceBests(): PatienceBests {
  if (typeof window === "undefined") return empty;
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return empty;
  }
}

export function savePatienceBest(id: PatienceId, score: number) {
  const next = loadPatienceBests();
  if (score > next[id]) {
    next[id] = score;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Private browsing: the score lasts until the page closes.
    }
  }
  return next;
}
