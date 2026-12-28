"use client";

import { useEffect, useState } from "react";
import { loadBests, saveBest, type DrillId } from "@/lib/chess/scores";
import { START, isLight, pawnFrom, pieceFrom, randomSquare, squareName } from "@/lib/chess/vision";
import ChessFindDrill from "@/components/studio/ChessFindDrill";
import ChessTapVision from "@/components/studio/ChessTapVision";
import ChessRebuild from "@/components/studio/ChessRebuild";
import ComputerGame from "@/components/studio/ComputerGame";
import HowToPlay from "@/components/studio/HowToPlay";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const ROUND = 60;

const PATH: { id: DrillId | "blindplay"; label: string; why: string }[] = [
  { id: "color", label: "1. Color", why: "Name light or dark with no board." },
  { id: "find", label: "2. Hear a square", why: "The square is spoken. You tap it. Coordinates become places." },
  { id: "home", label: "3. Home pieces", why: "Who lives on a1, e1, d8 — from memory, not from a diagram." },
  { id: "knight", label: "4. Knight", why: "Tap every landing from a square. Empty board, full L." },
  { id: "bishop", label: "5. Bishop", why: "Full diagonals. The board is a map, not a picture you stare at." },
  { id: "rook", label: "6. Rook", why: "Files and ranks as rays." },
  { id: "queen", label: "7. Queen", why: "Bishop plus rook in one picture." },
  { id: "king", label: "8. King", why: "The one-step halo." },
  { id: "pawn", label: "9. Pawn", why: "Only the capture squares. White and black face different ways." },
  { id: "recall", label: "10. Flash list", why: "Hold four squares after they vanish." },
  { id: "rebuild", label: "11. Hear a game", why: "Moves are spoken. You name what is left on a square." },
  { id: "blindplay", label: "12. Play blind", why: "Computer game with the pieces gone. Speak or type. This is the point." },
];

const TAP: DrillId[] = ["knight", "bishop", "rook", "queen", "king"];

function randomPawnSq(color: "w" | "b") {
  const rank = color === "w" ? 2 + Math.floor(Math.random() * 6) : 2 + Math.floor(Math.random() * 6);
  return squareName(Math.floor(Math.random() * 8), rank);
}

export default function ChessDrills() {
  const [mode, setMode] = useState<DrillId | "blindplay">("color");
  const [left, setLeft] = useState(ROUND);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [bests, setBests] = useState(loadBests);
  const [sq, setSq] = useState(randomSquare);
  const [homeSq, setHomeSq] = useState("e1");
  const [origin, setOrigin] = useState("d4");
  const [pawnColor, setPawnColor] = useState<"w" | "b">("w");
  const [seen, setSeen] = useState<string[]>([]);
  const [hidden, setHidden] = useState(false);
  const [pick, setPick] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setBests(loadBests());
  }, []);

  useEffect(() => {
    if (!running) return;
    if (left <= 0) {
      setRunning(false);
      if (mode !== "blindplay") setBests(saveBest(mode, score));
      void grantXp(dailyPracticeSource("chess"), 8);
      setMsg(`Time. ${score} this round.`);
      return;
    }
    const t = window.setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => window.clearTimeout(t);
  }, [running, left, mode, score]);

  const begin = () => {
    setScore(0);
    setLeft(ROUND);
    setRunning(true);
    setMsg("");
    setSq(randomSquare());
    setHomeSq(Object.keys(START)[Math.floor(Math.random() * 16)]);
    setOrigin(mode === "pawn" ? randomPawnSq(pawnColor) : randomSquare());
  };

  const hit = (right: boolean, text: string) => {
    if (!running && mode !== "rebuild") {
      setMsg("Start the clock first.");
      return;
    }
    if (right) setScore((n) => n + 1);
    setMsg(text);
  };

  const tapKind = TAP.includes(mode as DrillId) ? (mode as "knight" | "bishop" | "rook" | "queen" | "king") : null;

  const timed = mode !== "find" && mode !== "rebuild" && mode !== "blindplay";

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8b85d1]">Why this room exists</p>
        <h2 className="mt-2 text-2xl font-medium tracking-tight">Other blind trainers train clicking. This one trains seeing.</h2>
        <ul className="mt-4 space-y-2 text-[#b7b0a6]">
          <li>They leave the pieces on the board, so you practice mouse, not visualization.</li>
          <li>They stop at color quizzes and knight rings. You never hear a game, never rebuild a position, never play blind.</li>
          <li>They have no speech loop. Real blindfold chess is audio: opponent says a move, you answer.</li>
          <li>They are a separate toy from memory work. Here the same login holds Memory, this path, and live games.</li>
        </ul>
        <p className="mt-4 text-[#eee9e1]">
          Walk the steps. The last one is a real game with the board gone.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PATH.map((step) => (
          <button
            key={step.id}
            onClick={() => {
              setMode(step.id);
              setMsg("");
              setPick("");
              setRunning(false);
              setLeft(ROUND);
              setScore(0);
              setPawnColor(Math.random() < 0.5 ? "w" : "b");
              setOrigin(step.id === "pawn" ? randomPawnSq(Math.random() < 0.5 ? "w" : "b") : randomSquare());
            }}
            className={`rounded-full px-3 py-1.5 text-sm ${
              mode === step.id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"
            }`}
          >
            {step.label}
            {step.id !== "blindplay" ? (
              <span className="ml-1 text-xs opacity-70">{bests[step.id]}</span>
            ) : null}
          </button>
        ))}
      </div>

      <p className="text-[#b7b0a6]">{PATH.find((s) => s.id === mode)?.why}</p>
      <HowToPlay
        steps={[
          PATH.find((s) => s.id === mode)?.why || "",
          "Start the 60s clock on timed steps. How to play is this list.",
          "The last step is a real game with the pieces gone.",
        ].filter(Boolean)}
      />

      {timed && (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-lg text-[#eee9e1]">
            {left}s · this round {score} · best {bests[mode]}
          </p>
          <button
            onClick={begin}
            className="rounded-full bg-[#8b85d1] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Start 60s
          </button>
        </div>
      )}

      {mode === "color" && (
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8 text-center">
          <p className="text-6xl font-light tracking-widest">{sq}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => {
                const right = isLight(sq);
                hit(right, right ? `${sq} yes.` : `${sq} is ${isLight(sq) ? "light" : "dark"}.`);
                setSq(randomSquare());
              }}
              className="rounded-full bg-[#eee9e1] px-6 py-2 text-[#2c2a27]"
            >
              Light
            </button>
            <button
              onClick={() => {
                const right = !isLight(sq);
                hit(right, right ? `${sq} yes.` : `${sq} is ${isLight(sq) ? "light" : "dark"}.`);
                setSq(randomSquare());
              }}
              className="rounded-full border border-[#524e48] px-6 py-2"
            >
              Dark
            </button>
          </div>
        </div>
      )}

      {mode === "home" && (
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8 text-center">
          <p className="text-6xl font-light tracking-widest">{homeSq}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[...new Set(Object.values(START))].map((label) => (
              <button
                key={label}
                onClick={() => {
                  const right = START[homeSq] === label;
                  hit(right, right ? "Yes." : `${homeSq} is ${START[homeSq]}.`);
                  const keys = Object.keys(START);
                  setHomeSq(keys[Math.floor(Math.random() * keys.length)]);
                }}
                className="rounded-full border border-[#524e48] px-3 py-2 text-sm hover:border-[#8b85d1]"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {tapKind && (
        <ChessTapVision
          key={`${tapKind}-${origin}-${score}`}
          origin={origin}
          want={pieceFrom(tapKind, origin)}
          prompt={`Tap every square a ${tapKind} attacks from ${origin}. Origin is gold. Empty board.`}
          onDone={(ok, want) => {
            hit(ok, ok ? "Clean." : `From ${origin}: ${want.join(" ")}`);
            setOrigin(randomSquare());
          }}
        />
      )}

      {mode === "pawn" && (
        <ChessTapVision
          key={`pawn-${pawnColor}-${origin}-${score}`}
          origin={origin}
          want={pawnFrom(origin, pawnColor)}
          prompt={`Tap the capture squares of a ${pawnColor === "w" ? "white" : "black"} pawn on ${origin}. Not the push. Empty board.`}
          onDone={(ok, want) => {
            hit(ok, ok ? "Clean." : `Captures from ${origin}: ${want.join(" ") || "none"}`);
            const next = Math.random() < 0.5 ? "w" : "b";
            setPawnColor(next);
            setOrigin(randomPawnSq(next));
          }}
        />
      )}

      {mode === "recall" && (
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8">
          <p className="mb-4 font-mono text-2xl tracking-widest">
            {hidden ? "····" : seen.join("  ") || "—"}
          </p>
          <button
            onClick={() => {
              if (!running) {
                setMsg("Start the clock first.");
                return;
              }
              const list = [randomSquare(), randomSquare(), randomSquare(), randomSquare()];
              setSeen(list);
              setHidden(false);
              setPick("");
              window.setTimeout(() => setHidden(true), 2500);
            }}
            className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Flash four
          </button>
          {hidden && (
            <div className="mt-4 flex flex-wrap gap-2">
              <input
                value={pick}
                onChange={(e) => setPick(e.target.value)}
                className="min-w-64 flex-1 rounded-full border border-[#524e48] bg-[#2c2a27] px-4 py-2"
                placeholder="e4 d5 a1 h8"
              />
              <button
                onClick={() => {
                  const got = pick
                    .toLowerCase()
                    .split(/[\s,]+/)
                    .map((s) => s.trim())
                    .filter((s) => /^[a-h][1-8]$/.test(s));
                  const n = seen.filter((s, i) => got[i] === s).length;
                  hit(n === 4, `${n}/4 — ${seen.join(" ")}`);
                }}
                className="rounded-full border border-[#524e48] px-5 py-2"
              >
                Check
              </button>
            </div>
          )}
        </div>
      )}

      {mode === "find" && <ChessFindDrill best={bests.find} />}
      {mode === "rebuild" && (
        <ChessRebuild
          onScored={(ok) => {
            if (ok) {
              setScore((n) => {
                const next = n + 1;
                setBests(saveBest("rebuild", next));
                return next;
              });
            }
            setMsg(ok ? "Held." : "Look again. Speak the line once more.");
          }}
        />
      )}
      {mode === "blindplay" && <ComputerGame startBlind />}

      {msg && mode !== "find" && <p className="text-lg text-[#eee9e1]">{msg}</p>}
    </div>
  );
}
