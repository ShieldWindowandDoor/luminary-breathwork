export type Locus = {
  i: number;
  name: string;
};

export type Palace = {
  place: string;
  stops: Locus[];
  images: string[];
};

const KEY = "lum-loci-palace-v1";

export const EMPTY_STOPS = 10;

export function emptyPalace(): Palace {
  return {
    place: "Front door to kitchen",
    stops: Array.from({ length: EMPTY_STOPS }, (_, i) => ({
      i,
      name: defaultStop(i),
    })),
    images: Array.from({ length: EMPTY_STOPS }, () => ""),
  };
}

export function defaultStop(i: number) {
  return (
    [
      "Door",
      "Mat",
      "Hook",
      "Hall table",
      "Chair",
      "Window",
      "Sink",
      "Stove",
      "Table",
      "Back door",
    ][i] || `Stop ${i + 1}`
  );
}

export function loadPalace(): Palace {
  if (typeof window === "undefined") return emptyPalace();
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "null") as Palace | null;
    if (!parsed || !Array.isArray(parsed.stops)) return emptyPalace();
    return {
      place: parsed.place || emptyPalace().place,
      stops: emptyPalace().stops.map((s, i) => parsed.stops[i] || s),
      images: emptyPalace().images.map((img, i) => parsed.images?.[i] || img),
    };
  } catch {
    return emptyPalace();
  }
}

export function savePalace(palace: Palace) {
  localStorage.setItem(KEY, JSON.stringify(palace));
}
