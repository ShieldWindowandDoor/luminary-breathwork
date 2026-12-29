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
  { id: "color", label: "1. Color", why: "Is this square light or dark?" },
  { id: "find", label: "2. Hear a square", why: "You hear a square. Tap it on the board." },
  { id: "home", label: "3. Home pieces", why: "Which piece starts on this square?" },
  { id: "knight", label: "4. Knight", why: "Tap every square the knight can jump to." },
  { id: "bishop", label: "5. Bishop", why: "Tap every square on the bishop’s diagonals." },
  { id: "rook", label: "6. Rook", why: "Tap every square in the rook’s row and column." },
  { id: "queen", label: "7. Queen", why: "Tap every square the queen can reach." },
  { id: "king", label: "8. King", why: "Tap every square next to the king." },
  { id: "pawn", label: "9. Pawn", why: "Tap the squares the pawn can capture on." },
  { id: "recall", label: "10. Flash list", why: "Four squares show, then hide. Type them back." },
  { id: "rebuild", label: "11. Hear a game", why: "Listen to the moves, then say what is on a square." },
  { id: "blindplay", label: "12. Play blind", why: "Play the computer with the pieces hidden. Speak or type your moves." },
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
  const [bests, setBests] = useState<ReturnType<typeof loadBests> | null>(null);
  const [sq, setSq] = useState("d4");
  const [homeSq, setHomeSq] = useState("e1");
  const [origin, setOrigin] = useState("d4");
  const [pawnColor, setPawnColor] = useState<"w" | "b">("w");
  const [seen, setSeen] = useState<string[]>([]);
  const [hidden, setHidden] = useState(false);
  const [pick, setPick] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setBests(loadBests());
    setSq(randomSquare());
  }, []);

  useEffect(() => {
    if (!running) return;
    if (left <= 0) {
      setRunning(false);
      if (mode !== "blindplay") setBests(saveBest(mode, score));
      void grantXp(dailyPracticeSource("chess"), 8);
      setMsg(`Time’s up. You got ${score}.`);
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
      setMsg("Press Start first.");
      return;
    }
    if (right) setScore((n) => n + 1);
    setMsg(text);
  };

  const tapKind = TAP.includes(mode as DrillId) ? (mode as "knight" | "bishop" | "rook" | "queen" | "king") : null;

  const timed = mode !== "find" && mode !== "rebuild" && mode !== "blindplay";

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-line bg-white p-6">
        <h2 className="text-2xl font-medium tracking-tight">Learn to play without seeing the board</h2>
        <p className="mt-3 text-soft">
          Start with the color of a square and work through the steps. The last one is a full game with the pieces hidden.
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
            className={`rounded-[10px] px-3 py-1.5 text-sm ${
              mode === step.id ? "bg-iris text-white" : "border border-edge bg-white"
            }`}
          >
            {step.label}
            {step.id !== "blindplay" ? (
              <span className="ml-1 text-xs opacity-70">{bests?.[step.id] || ""}</span>
            ) : null}
          </button>
        ))}
      </div>

      <p className="text-soft">{PATH.find((s) => s.id === mode)?.why}</p>
      <HowToPlay
        steps={[
          "Most steps are one-minute rounds. Press Start and answer as many as you can.",
          "Work through the steps in order. Each one builds the picture you need for the next.",
          "The last step is a full game with the pieces hidden.",
        ]}
      />

      {timed && (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-lg text-ink">
            {left} seconds · score {score} · best {bests?.[mode] ?? 0}
          </p>
          <button
            onClick={begin}
            className="rounded-[10px] bg-iris px-4 py-2 text-sm font-semibold text-white"
          >
            Start
          </button>
        </div>
      )}

      {mode === "color" && (
        <div className="rounded-3xl border border-line bg-white p-8 text-center">
          <p className="text-6xl font-light tracking-widest">{sq}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => {
                const right = isLight(sq);
                hit(right, right ? `${sq} yes.` : `${sq} is ${isLight(sq) ? "light" : "dark"}.`);
                setSq(randomSquare());
              }}
              className="rounded-[10px] bg-ink px-6 py-2 text-white"
            >
              Light
            </button>
            <button
              onClick={() => {
                const right = !isLight(sq);
                hit(right, right ? `${sq} yes.` : `${sq} is ${isLight(sq) ? "light" : "dark"}.`);
                setSq(randomSquare());
              }}
              className="rounded-[10px] border border-edge px-6 py-2"
            >
              Dark
            </button>
          </div>
        </div>
      )}

      {mode === "home" && (
        <div className="rounded-3xl border border-line bg-white p-8 text-center">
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
                className="rounded-[10px] border border-edge px-3 py-2 text-sm hover:border-iris"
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
          prompt={`Tap every square a ${tapKind} attacks from ${origin}. The piece is on the gold square.`}
          onDone={(ok, want) => {
            hit(ok, ok ? "All correct." : `From ${origin}: ${want.join(" ")}`);
            setOrigin(randomSquare());
          }}
        />
      )}

      {mode === "pawn" && (
        <ChessTapVision
          key={`pawn-${pawnColor}-${origin}-${score}`}
          origin={origin}
          want={pawnFrom(origin, pawnColor)}
          prompt={`Tap the capture squares of a ${pawnColor === "w" ? "white" : "black"} pawn on ${origin}. The pawn is on the gold square.`}
          onDone={(ok, want) => {
            hit(ok, ok ? "All correct." : `Captures from ${origin}: ${want.join(" ") || "none"}`);
            const next = Math.random() < 0.5 ? "w" : "b";
            setPawnColor(next);
            setOrigin(randomPawnSq(next));
          }}
        />
      )}

      {mode === "recall" && (
        <div className="rounded-3xl border border-line bg-white p-8">
          <p className="mb-4 font-mono text-2xl tracking-widest">
            {hidden ? "····" : seen.join("  ") || "—"}
          </p>
          <button
            onClick={() => {
              if (!running) {
                setMsg("Press Start first.");
                return;
              }
              const list = [randomSquare(), randomSquare(), randomSquare(), randomSquare()];
              setSeen(list);
              setHidden(false);
              setPick("");
              window.setTimeout(() => setHidden(true), 2500);
            }}
            className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
          >
            Flash four
          </button>
          {hidden && (
            <div className="mt-4 flex flex-wrap gap-2">
              <input
                value={pick}
                onChange={(e) => setPick(e.target.value)}
                className="min-w-64 flex-1 rounded-[10px] border border-edge bg-paper px-4 py-2"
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
                  hit(n === 4, `${n} of 4. They were ${seen.join(" ")}.`);
                }}
                className="rounded-[10px] border border-edge px-5 py-2"
              >
                Check
              </button>
            </div>
          )}
        </div>
      )}

      {mode === "find" && <ChessFindDrill best={(bests ?? loadBests()).find} />}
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

      {msg && mode !== "find" && <p className="text-lg text-ink">{msg}</p>}
    </div>
  );
}
