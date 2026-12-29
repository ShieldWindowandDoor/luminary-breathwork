import { distance } from "@/lib/memory/words";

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

/** Things that are easy to picture. */
export const THINGS = [
  "walrus", "trumpet", "cactus", "pancake", "ladder", "octopus", "candle", "tractor", "pineapple", "violin",
  "penguin", "bathtub", "volcano", "sandwich", "robot", "peacock", "bicycle", "watermelon", "dragon", "teapot",
  "crocodile", "parachute", "snowman", "lobster", "typewriter", "giraffe", "balloon", "anvil", "scarecrow", "jellyfish",
  "fountain", "wheelbarrow", "gorilla", "chandelier", "donut", "canoe", "flamingo", "drum", "pumpkin", "telescope",
  "spider", "wig", "cannon", "honey", "camel", "mirror", "popcorn", "statue", "lizard", "surfboard",
  "accordion", "igloo", "mushroom", "sheep", "skateboard", "lemon", "helmet", "whale", "pirate", "toaster",
  "rainbow", "beehive", "tuba", "goat", "chainsaw", "cupcake", "owl", "windmill", "sausage", "treasure",
  "swan", "microphone", "coconut", "tiger", "broom", "fireworks", "kangaroo", "cheese", "suitcase", "ostrich",
];

const SMALL = new Set(["the", "a", "an", "and", "of", "to", "my", "some", "for", "with", "at", "in", "on"]);
const wordsIn = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !SMALL.has(w));
const same = (a: string, b: string) =>
  a === b || `${a}s` === b || a === `${b}s` || (a.length >= 6 && distance(a, b) <= (a.length >= 9 ? 2 : 1));

/** Small spelling slips count. For "call mom", "mom" is enough but "call" is not. */
export function isRight(want: string, typed: string) {
  const wanted = wordsIn(want);
  const got = wordsIn(typed);
  if (!wanted.length || !got.length) return want.trim() !== "" && want.trim() === typed.trim();
  const hit = wanted.map((w) => got.some((g) => same(w, g)));
  return hit[hit.length - 1] || hit.filter(Boolean).length > wanted.length / 2;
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
