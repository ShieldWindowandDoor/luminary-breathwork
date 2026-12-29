"use client";

import { useMemo, useState } from "react";
import { Chess, type Square } from "chess.js";
import { speakChess } from "@/lib/chess/speech";
import { isLight, randomSquare } from "@/lib/chess/vision";

const NAMES: Record<string, string> = {
  p: "pawn",
  n: "knight",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
};

function pieceLabel(game: Chess, sq: string) {
  const piece = game.get(sq as Square);
  if (!piece) return "empty";
  return `${piece.color === "w" ? "white" : "black"} ${NAMES[piece.type]}`;
}

function playLine(plies: number) {
  const g = new Chess();
  for (let i = 0; i < plies; i++) {
    const legal = g.moves();
    if (!legal.length) break;
    g.move(legal[Math.floor(Math.random() * legal.length)]);
  }
  return g;
}

export default function ChessRebuild({
  onScored,
}: {
  onScored: (ok: boolean) => void;
}) {
  const [seed, setSeed] = useState(0);
  const [plies, setPlies] = useState(6);
  const game = useMemo(() => playLine(plies), [seed, plies]);
  const line = game.history();
  const [q, setQ] = useState(0);
  const [heard, setHeard] = useState(false);
  const [msg, setMsg] = useState("");

  const ask = useMemo(() => {
    const sq = randomSquare();
    return {
      sq,
      piece: pieceLabel(game, sq),
      light: isLight(sq),
      turn: game.turn() === "w" ? "white" : "black",
    };
  }, [game, q]);

  const speakLine = () => {
    setHeard(true);
    line.forEach((san, i) => {
      window.setTimeout(() => speakChess(san), i * 900);
    });
  };

  return (
    <div className="space-y-5 rounded-3xl border border-line bg-white p-6">
      <p className="text-soft">
        Listen to a real game, then answer from the picture in your head.
      </p>
      <label className="block text-sm">
        Plies (half-moves)
        <input
          type="number"
          min={4}
          max={16}
          value={plies}
          onChange={(e) => setPlies(Number(e.target.value) || 6)}
          className="mt-1 w-full rounded-xl border border-edge bg-paper px-3 py-2"
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={speakLine}
          className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
        >
          Speak the game
        </button>
        <button
          onClick={() => {
            setSeed((n) => n + 1);
            setHeard(false);
            setMsg("");
            setQ(0);
          }}
          className="rounded-[10px] border border-edge px-5 py-2 text-sm"
        >
          New line
        </button>
      </div>
      <p className="font-mono text-sm leading-relaxed text-ink">
        {heard ? line.join("  ") : "Moves stay hidden until you listen (or reveal)."}
      </p>
      {heard && (
        <div className="space-y-3">
          <p className="text-xl">
            What is on <span className="tracking-widest">{ask.sq}</span>?
          </p>
          <div className="flex flex-wrap gap-2">
            {["empty", "white pawn", "black pawn", "white knight", "black knight", "white bishop", "black bishop", "white rook", "black rook", "white queen", "black queen", "white king", "black king"].map(
              (label) => (
                <button
                  key={label}
                  onClick={() => {
                    const ok = label === ask.piece;
                    onScored(ok);
                    setMsg(
                      ok
                        ? `Yes. ${ask.sq} is ${ask.piece}. ${ask.turn} to move.`
                        : `${ask.sq} is ${ask.piece}. ${ask.turn} to move. It is ${ask.light ? "light" : "dark"}.`
                    );
                    setQ((n) => n + 1);
                  }}
                  className="rounded-[10px] border border-edge px-3 py-1.5 text-sm hover:border-iris"
                >
                  {label}
                </button>
              )
            )}
          </div>
        </div>
      )}
      {msg && <p className="text-ink">{msg}</p>}
    </div>
  );
}
