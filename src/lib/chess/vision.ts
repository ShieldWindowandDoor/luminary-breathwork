const FILES = "abcdefgh";

export function squareName(file: number, rank: number) {
  return `${FILES[file]}${rank}`;
}

export function parseSq(sq: string) {
  return { f: FILES.indexOf(sq[0]), r: Number(sq[1]) };
}

export function isLight(sq: string) {
  const { f, r } = parseSq(sq);
  return (f + r) % 2 === 1;
}

export function randomSquare() {
  return squareName(Math.floor(Math.random() * 8), 1 + Math.floor(Math.random() * 8));
}

function walk(sq: string, steps: [number, number][], slide: boolean) {
  const { f, r } = parseSq(sq);
  const out: string[] = [];
  for (const [df, dr] of steps) {
    let nf = f + df;
    let nr = r + dr;
    while (nf >= 0 && nf <= 7 && nr >= 1 && nr <= 8) {
      out.push(squareName(nf, nr));
      if (!slide) break;
      nf += df;
      nr += dr;
    }
  }
  return out.sort();
}

const KNIGHT: [number, number][] = [
  [1, 2],
  [1, -2],
  [-1, 2],
  [-1, -2],
  [2, 1],
  [2, -1],
  [-2, 1],
  [-2, -1],
];
const BISHOP: [number, number][] = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const ROOK: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const KING: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

export function knightFrom(sq: string) {
  return walk(sq, KNIGHT, false);
}
export function bishopFrom(sq: string) {
  return walk(sq, BISHOP, true);
}
export function rookFrom(sq: string) {
  return walk(sq, ROOK, true);
}
export function queenFrom(sq: string) {
  return [...new Set([...bishopFrom(sq), ...rookFrom(sq)])].sort();
}
export function kingFrom(sq: string) {
  return walk(sq, KING, false);
}

export const START: Record<string, string> = {
  a1: "white rook",
  b1: "white knight",
  c1: "white bishop",
  d1: "white queen",
  e1: "white king",
  f1: "white bishop",
  g1: "white knight",
  h1: "white rook",
  a8: "black rook",
  b8: "black knight",
  c8: "black bishop",
  d8: "black queen",
  e8: "black king",
  f8: "black bishop",
  g8: "black knight",
  h8: "black rook",
};

export function pawnFrom(sq: string, color: "w" | "b") {
  const { f, r } = parseSq(sq);
  const dr = color === "w" ? 1 : -1;
  const out: string[] = [];
  for (const df of [-1, 1]) {
    const nf = f + df;
    const nr = r + dr;
    if (nf >= 0 && nf <= 7 && nr >= 1 && nr <= 8) out.push(squareName(nf, nr));
  }
  return out.sort();
}

export function pieceFrom(kind: "knight" | "bishop" | "rook" | "queen" | "king", sq: string) {
  if (kind === "knight") return knightFrom(sq);
  if (kind === "bishop") return bishopFrom(sq);
  if (kind === "rook") return rookFrom(sq);
  if (kind === "queen") return queenFrom(sq);
  return kingFrom(sq);
}
