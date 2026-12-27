"use client";

import { useEffect, useState } from "react";
import { loadBests, saveBest, type DrillId } from "@/lib/chess/scores";
import ChessFindDrill from "@/components/studio/ChessFindDrill";

const FILES = "abcdefgh";
const RANKS = "12345678";
const ROUND = 60;

const START: Record<string, string> = {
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

function square() {
  return `${FILES[Math.floor(Math.random() * 8)]}${RANKS[Math.floor(Math.random() * 8)]}`;
}

function isLight(sq: string) {
  const f = FILES.indexOf(sq[0]);
  const r = Number(sq[1]);
  return (f + r) % 2 === 1;
}

function knightFrom(sq: string) {
  const f = FILES.indexOf(sq[0]);
  const r = Number(sq[1]);
  const out: string[] = [];
  for (const [df, dr] of [
    [1, 2],
    [1, -2],
    [-1, 2],
    [-1, -2],
    [2, 1],
    [2, -1],
    [-2, 1],
    [-2, -1],
  ] as const) {
    const nf = f + df;
    const nr = r + dr;
    if (nf >= 0 && nf <= 7 && nr >= 1 && nr <= 8) out.push(`${FILES[nf]}${nr}`);
  }
  return out.sort();
}

function bishopFrom(sq: string) {
  const f0 = FILES.indexOf(sq[0]);
  const r0 = Number(sq[1]);
  const out: string[] = [];
  for (const [df, dr] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ] as const) {
    let f = f0 + df;
    let r = r0 + dr;
    while (f >= 0 && f <= 7 && r >= 1 && r <= 8) {
      out.push(`${FILES[f]}${r}`);
      f += df;
      r += dr;
    }
  }
  return out.sort();
}

function parseSquares(raw: string) {
  return raw
    .toLowerCase()
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter((s) => /^[a-h][1-8]$/.test(s));
}

export default function ChessDrills() {
  const [mode, setMode] = useState<DrillId>("color");
  const [left, setLeft] = useState(ROUND);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [bests, setBests] = useState(loadBests);
  const [sq, setSq] = useState(square);
  const [homeSq, setHomeSq] = useState("e1");
  const [knightSq, setKnightSq] = useState("g1");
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
      setBests(saveBest(mode, score));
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
    setSq(square());
    setHomeSq(Object.keys(START)[Math.floor(Math.random() * 16)]);
    setKnightSq(square());
  };

  const hit = (right: boolean, text: string) => {
    if (!running) {
      setMsg("Start the clock first.");
      return;
    }
    if (right) setScore((n) => n + 1);
    setMsg(text);
  };

  const answerColor = (light: boolean) => {
    const right = isLight(sq) === light;
    hit(right, right ? `${sq} yes.` : `${sq} is ${isLight(sq) ? "light" : "dark"}.`);
    setSq(square());
  };

  const answerHome = (label: string) => {
    const right = START[homeSq] === label;
    hit(right, right ? "Yes." : `${homeSq} is ${START[homeSq]}.`);
    const keys = Object.keys(START);
    setHomeSq(keys[Math.floor(Math.random() * keys.length)]);
  };

  const checkKnight = () => {
    const want = knightFrom(knightSq);
    const got = [...new Set(parseSquares(pick))].sort();
    const right = want.length === got.length && want.every((s, i) => s === got[i]);
    hit(right, right ? "Clean." : `From ${knightSq}: ${want.join(" ")}`);
    setKnightSq(square());
    setPick("");
  };

  const checkBishop = () => {
    const want = bishopFrom(knightSq);
    const got = [...new Set(parseSquares(pick))].sort();
    const right = want.length === got.length && want.every((s, i) => s === got[i]);
    hit(right, right ? "Clean." : `From ${knightSq}: ${want.join(" ")}`);
    setKnightSq(square());
    setPick("");
  };

  const flash = () => {
    if (!running) {
      setMsg("Start the clock first.");
      return;
    }
    const list = [square(), square(), square(), square()];
    setSeen(list);
    setHidden(false);
    setPick("");
    window.setTimeout(() => setHidden(true), 2500);
  };

  const checkRecall = () => {
    const got = parseSquares(pick);
    const n = seen.filter((s, i) => got[i] === s).length;
    hit(n === 4, `${n}/4 — ${seen.join(" ")}`);
  };

  const modes: { id: DrillId; label: string }[] = [
    { id: "color", label: "Square color" },
    { id: "home", label: "Who starts here" },
    { id: "knight", label: "Knight from" },
    { id: "bishop", label: "Bishop from" },
    { id: "recall", label: "Hidden list" },
    { id: "find", label: "Find square" },
  ];

  return (
    <>
      {mode !== "find" && (
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <p className="text-lg text-indigo-200">
          {left}s · this round {score} · best {bests[mode]}
        </p>
        <button
          onClick={begin}
          className="rounded-full bg-indigo-500 px-4 py-2 text-sm font-bold uppercase"
        >
          Start 60s
        </button>
      </div>
      )}
      <div className="mb-6 flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setMode(m.id);
              setMsg("");
              setPick("");
              setRunning(false);
              setLeft(ROUND);
              setScore(0);
            }}
            className={`rounded-full px-4 py-2 text-sm ${
              mode === m.id ? "bg-indigo-500" : "border border-slate-700"
            }`}
          >
            {m.label}
            <span className="ml-2 text-xs opacity-70">{bests[m.id]}</span>
          </button>
        ))}
      </div>

      {mode === "color" && (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-6xl font-light tracking-widest">{sq}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => answerColor(true)}
              className="rounded-full bg-amber-100 px-6 py-2 text-slate-900"
            >
              Light
            </button>
            <button
              onClick={() => answerColor(false)}
              className="rounded-full bg-slate-800 px-6 py-2"
            >
              Dark
            </button>
          </div>
        </div>
      )}

      {mode === "home" && (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-6xl font-light tracking-widest">{homeSq}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[...new Set(Object.values(START))].map((label) => (
              <button
                key={label}
                onClick={() => answerHome(label)}
                className="rounded-full border border-slate-600 px-3 py-2 text-sm hover:bg-indigo-600"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {(mode === "knight" || mode === "bishop") && (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <p className="text-center text-6xl font-light tracking-widest">{knightSq}</p>
          <p className="mt-2 text-center text-sm text-slate-400">
            {mode === "bishop"
              ? "Every square this bishop can go. Empty board, so full diagonals."
              : "Every square this knight can land."}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <input
              value={pick}
              onChange={(e) => setPick(e.target.value)}
              className="min-w-64 flex-1 rounded-full border border-slate-700 bg-slate-950 px-4 py-2"
              placeholder={mode === "bishop" ? "b2 c3 d4 …" : "e2 f3 …"}
            />
            <button
              onClick={mode === "bishop" ? checkBishop : checkKnight}
              className="rounded-full bg-indigo-500 px-5 py-2 text-sm font-bold uppercase"
            >
              Check
            </button>
          </div>
        </div>
      )}

      {mode === "recall" && (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <p className="mb-4 font-mono text-2xl tracking-widest">
            {hidden ? "····" : seen.join("  ") || "—"}
          </p>
          <button
            onClick={flash}
            className="rounded-full bg-indigo-500 px-5 py-2 text-sm font-bold uppercase"
          >
            Flash four
          </button>
          {hidden && (
            <div className="mt-4 flex flex-wrap gap-2">
              <input
                value={pick}
                onChange={(e) => setPick(e.target.value)}
                className="min-w-64 flex-1 rounded-full border border-slate-700 bg-slate-950 px-4 py-2"
                placeholder="e4 d5 a1 h8"
              />
              <button
                onClick={checkRecall}
                className="rounded-full border border-indigo-400/50 px-5 py-2"
              >
                Check
              </button>
            </div>
          )}
        </div>
      )}
      {mode === "find" && <ChessFindDrill best={bests.find} />}
      {msg && mode !== "find" && <p className="mt-4 text-lg text-indigo-200">{msg}</p>}
    </>
  );
}
