"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { Chessboard } from "react-chessboard";
import { BOARD_THEMES, loadTheme } from "@/lib/chess/themes";
import { saveBest } from "@/lib/chess/scores";
import { speakChess } from "@/lib/chess/speech";

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;
const RANKS = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;
const EMPTY = "8/8/8/8/8/8/8/8 w - - 0 1";

function speakSquare(sq: string) {
  speakChess(sq);
}

export default function ChessFindDrill({ best }: { best: number }) {
  const theme = BOARD_THEMES.find((t) => t.id === loadTheme()) ?? BOARD_THEMES[0];
  const [side, setSide] = useState<"white" | "black">("white");
  const [files, setFiles] = useState<string[]>([...FILES]);
  const [ranks, setRanks] = useState<string[]>([...RANKS]);
  const [limitKind, setLimitKind] = useState<"time" | "count">("count");
  const [seconds, setSeconds] = useState(60);
  const [maxN, setMaxN] = useState(100);
  const [running, setRunning] = useState(false);
  const [left, setLeft] = useState(60);
  const [asked, setAsked] = useState(0);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [target, setTarget] = useState("");
  const [flash, setFlash] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [bestShown, setBestShown] = useState(best);

  const pool = useMemo(() => {
    const f = files.length ? files : [...FILES];
    const r = ranks.length ? ranks : [...RANKS];
    const out: string[] = [];
    for (const file of f) for (const rank of r) out.push(`${file}${rank}`);
    return out;
  }, [files, ranks]);

  const next = useCallback(
    (fromPool = pool) => {
      if (!fromPool.length) return "";
      const sq = fromPool[Math.floor(Math.random() * fromPool.length)];
      setTarget(sq);
      speakSquare(sq);
      return sq;
    },
    [pool]
  );

  const finish = (finalScore: number) => {
    setRunning(false);
    setBestShown(saveBest("find", finalScore).find);
    setMsg(`Done. ${finalScore} hits.`);
  };

  const start = () => {
    if (!pool.length) {
      setMsg("Pick at least one file and rank.");
      return;
    }
    scoreRef.current = 0;
    setScore(0);
    setAsked(0);
    setMsg("");
    setRunning(true);
    setLeft(seconds);
    next();
    if (limitKind === "time") {
      const started = Date.now();
      const tick = window.setInterval(() => {
        const remain = Math.max(0, seconds - Math.floor((Date.now() - started) / 1000));
        setLeft(remain);
        if (remain <= 0) {
          window.clearInterval(tick);
        }
      }, 200);
      window.setTimeout(() => {
        window.clearInterval(tick);
        finish(scoreRef.current);
      }, seconds * 1000);
    }
  };

  const clickSq = ({ square }: { square: string }) => {
    if (!running || !target) return;
    const right = square === target;
    setFlash({
      [square]: right ? "rgba(34,197,94,.55)" : "rgba(239,68,68,.5)",
    });
    window.setTimeout(() => setFlash({}), 220);
    const nextScore = right ? scoreRef.current + 1 : scoreRef.current;
    if (right) {
      scoreRef.current = nextScore;
      setScore(nextScore);
    }
    const n = asked + 1;
    setAsked(n);
    if (limitKind === "count" && n >= maxN) {
      finish(nextScore);
      return;
    }
    next();
  };

  const toggle = (list: string[], v: string, set: (x: string[]) => void) => {
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(280px,420px)_1fr]">
      <div className="w-full max-w-[420px]">
        <p className="mb-3 text-2xl font-light tracking-widest text-[#eee9e1]">
          {running ? target.toUpperCase() : "—"}
        </p>
        <Chessboard
          options={{
            id: "lum-find",
            position: EMPTY,
            boardOrientation: side,
            allowDragging: false,
            onSquareClick: clickSq,
            squareStyles: Object.fromEntries(
              Object.entries(flash).map(([sq, bg]) => [sq, { backgroundColor: bg }])
            ),
            darkSquareStyle: { backgroundColor: theme.dark },
            lightSquareStyle: { backgroundColor: theme.light },
            boardStyle: {
              width: "100%",
              height: "auto",
              aspectRatio: "1 / 1",
              rowGap: 0,
              columnGap: 0,
              alignContent: "stretch",
              borderRadius: 12,
              overflow: "hidden",
            },
          }}
        />
      </div>
      <div className="space-y-5">
        <p className="text-[#eee9e1]">
          {running
            ? limitKind === "time"
              ? `${left}s · ${score} hits`
              : `${asked}/${maxN} · ${score} hits`
            : `Best ${bestShown}`}
        </p>
        <label className="block text-sm">
          You sit
          <select
            value={side}
            onChange={(e) => setSide(e.target.value as "white" | "black")}
            className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
            disabled={running}
          >
            <option value="white">White (rank 1 near you)</option>
            <option value="black">Black (rank 8 near you)</option>
          </select>
        </label>
        <div>
          <p className="mb-2 text-sm">Files</p>
          <div className="flex flex-wrap gap-2">
            {FILES.map((f) => (
              <label key={f} className="flex items-center gap-1 text-sm">
                <input
                  type="checkbox"
                  checked={files.includes(f)}
                  onChange={() => toggle(files, f, setFiles)}
                  disabled={running}
                />
                {f}
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm">Ranks</p>
          <div className="flex flex-wrap gap-2">
            {RANKS.map((r) => (
              <label key={r} className="flex items-center gap-1 text-sm">
                <input
                  type="checkbox"
                  checked={ranks.includes(r)}
                  onChange={() => toggle(ranks, r, setRanks)}
                  disabled={running}
                />
                {r}
              </label>
            ))}
          </div>
        </div>
        <label className="block text-sm">
          Stop after
          <select
            value={limitKind}
            onChange={(e) => setLimitKind(e.target.value as "time" | "count")}
            className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
            disabled={running}
          >
            <option value="count">A number of squares</option>
            <option value="time">A timer</option>
          </select>
        </label>
        {limitKind === "count" ? (
          <label className="block text-sm">
            Squares
            <input
              type="number"
              min={5}
              max={500}
              value={maxN}
              onChange={(e) => setMaxN(Number(e.target.value) || 100)}
              className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
              disabled={running}
            />
          </label>
        ) : (
          <label className="block text-sm">
            Seconds
            <input
              type="number"
              min={10}
              max={600}
              value={seconds}
              onChange={(e) => setSeconds(Number(e.target.value) || 60)}
              className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
              disabled={running}
            />
          </label>
        )}
        <button
          onClick={start}
          disabled={running}
          className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-40"
        >
          Start
        </button>
        {msg && <p className="text-[#eee9e1]">{msg}</p>}
      </div>
    </div>
  );
}
