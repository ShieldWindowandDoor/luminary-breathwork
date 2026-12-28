export type Opening = {
  id: string;
  name: string;
  /** SAN moves for both sides, in order. Engine picks a random matching continuation. */
  lines: string[][];
};

export const OPENINGS: Opening[] = [
  {
    id: "surprise",
    name: "Surprise (mix)",
    lines: [],
  },
  {
    id: "italian",
    name: "Italian",
    lines: [
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"],
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6"],
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Be7"],
    ],
  },
  {
    id: "ruy",
    name: "Ruy Lopez",
    lines: [
      ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6"],
      ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6"],
      ["e4", "e5", "Nf3", "Nc6", "Bb5", "d6"],
    ],
  },
  {
    id: "sicilian",
    name: "Sicilian",
    lines: [
      ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6"],
      ["e4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "Nf6"],
      ["e4", "c5", "c3", "Nf6"],
    ],
  },
  {
    id: "french",
    name: "French",
    lines: [
      ["e4", "e6", "d4", "d5", "Nc3", "Nf6"],
      ["e4", "e6", "d4", "d5", "Nd2", "c5"],
      ["e4", "e6", "d4", "d5", "e5", "c5"],
    ],
  },
  {
    id: "qg",
    name: "Queen's Gambit",
    lines: [
      ["d4", "d5", "c4", "e6", "Nc3", "Nf6"],
      ["d4", "d5", "c4", "c6"],
      ["d4", "d5", "c4", "dxc4"],
    ],
  },
  {
    id: "london",
    name: "London",
    lines: [
      ["d4", "d5", "Nf3", "Nf6", "Bf4", "e6"],
      ["d4", "Nf6", "Nf3", "e6", "Bf4", "c5"],
    ],
  },
  {
    id: "caro",
    name: "Caro-Kann",
    lines: [
      ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5"],
      ["e4", "c6", "d4", "d5", "e5", "Bf5"],
      ["e4", "c6", "d4", "d5", "Nd2", "dxe4"],
    ],
  },
  {
    id: "english",
    name: "English",
    lines: [
      ["c4", "e5", "Nc3", "Nf6", "Nf3", "Nc6"],
      ["c4", "c5", "Nc3", "Nc6", "g3", "g6"],
      ["c4", "Nf6", "Nc3", "e6", "Nf3", "d5"],
    ],
  },
  {
    id: "kid",
    name: "King's Indian",
    lines: [
      ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6"],
      ["d4", "Nf6", "c4", "g6", "Nc3", "d5"],
    ],
  },
  {
    id: "nimzo",
    name: "Nimzo-Indian",
    lines: [
      ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4"],
      ["d4", "Nf6", "c4", "e6", "Nf3", "b6"],
    ],
  },
  {
    id: "kings-pawn",
    name: "King's pawn mix",
    lines: [
      ["e4", "e5", "Nf3", "Nc6", "d4", "exd4"],
      ["e4", "e5", "Nc3", "Nf6"],
      ["e4", "e5", "f4", "exf4"],
    ],
  },
];

export function bookMove(historySan: string[], openingId: string): string | null {
  const pool =
    openingId === "surprise"
      ? OPENINGS.flatMap((o) => o.lines)
      : (OPENINGS.find((o) => o.id === openingId)?.lines ?? []);
  const next = pool
    .filter((line) => line.length > historySan.length)
    .filter((line) => line.slice(0, historySan.length).every((m, i) => m === historySan[i]))
    .map((line) => line[historySan.length]);
  if (!next.length) return null;
  return next[Math.floor(Math.random() * next.length)];
}
