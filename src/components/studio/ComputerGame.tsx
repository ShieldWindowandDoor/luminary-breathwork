"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import { OPENINGS, bookMove } from "@/lib/chess/openings";
import { BOARD_THEMES, loadTheme, saveTheme, type ThemeId } from "@/lib/chess/themes";
import { canListen, listenOnce, normalizeMoveText, speakChess } from "@/lib/chess/speech";

const ENGINE = "/engines/stockfish-19-lite-single.js";

const LEVELS = [
  { id: "beginner", label: "Beginner", skill: 0, elo: 800, depth: 5, random: 0.22 },
  { id: "easy", label: "Easy", skill: 4, elo: 1100, depth: 7, random: 0.1 },
  { id: "club", label: "Club", skill: 8, elo: 1450, depth: 10, random: 0.04 },
  { id: "strong", label: "Strong", skill: 14, elo: 1800, depth: 12, random: 0 },
  { id: "master", label: "Master", skill: 20, elo: 0, depth: 15, random: 0 },
] as const;

type LevelId = (typeof LEVELS)[number]["id"];

function uciLine(game: Chess) {
  return game
    .history({ verbose: true })
    .map((m) => `${m.from}${m.to}${m.promotion ?? ""}`)
    .join(" ");
}

export default function ComputerGame({ startBlind = false }: { startBlind?: boolean }) {
  const gameRef = useRef(new Chess());
  const workerRef = useRef<Worker | null>(null);
  const pendingRef = useRef<((uci: string) => void) | null>(null);
  const [fen, setFen] = useState(gameRef.current.fen());
  const [color, setColor] = useState<"w" | "b">("w");
  const [level, setLevel] = useState<LevelId>("easy");
  const [opening, setOpening] = useState("surprise");
  const [themeId, setThemeId] = useState<ThemeId>("olive");
  const [status, setStatus] = useState("Engine loading…");
  const [thinking, setThinking] = useState(false);
  const [ready, setReady] = useState(false);
  const [gameKey, setGameKey] = useState(0);
  const [typed, setTyped] = useState("");
  const [voiceOn, setVoiceOn] = useState(true);
  const [listenOn, setListenOn] = useState(false);
  const [blind, setBlind] = useState(startBlind);
  const [selected, setSelected] = useState<string | null>(null);
  const tapLock = useRef(false);
  const EMPTY = "8/8/8/8/8/8/8/8 w - - 0 1";

  const levelCfg = LEVELS.find((l) => l.id === level) ?? LEVELS[1];
  const theme = BOARD_THEMES.find((t) => t.id === themeId) ?? BOARD_THEMES[0];

  useEffect(() => {
    setThemeId(loadTheme());
  }, []);

  const applyEngine = useCallback(() => {
    const w = workerRef.current;
    if (!w) return;
    w.postMessage("setoption name Skill Level value " + levelCfg.skill);
    if (levelCfg.elo) {
      w.postMessage("setoption name UCI_LimitStrength value true");
      w.postMessage("setoption name UCI_Elo value " + levelCfg.elo);
    } else {
      w.postMessage("setoption name UCI_LimitStrength value false");
    }
  }, [levelCfg]);

  useEffect(() => {
    const worker = new Worker(ENGINE);
    workerRef.current = worker;
    worker.onmessage = (ev: MessageEvent<string>) => {
      const line = String(ev.data);
      if (line.includes("uciok") || line.startsWith("id name")) setReady(true);
      const m = line.match(/^bestmove\s+(\S+)/);
      if (m && pendingRef.current) {
        const fn = pendingRef.current;
        pendingRef.current = null;
        fn(m[1]);
      }
    };
    worker.postMessage("uci");
    worker.postMessage("isready");
    return () => {
      worker.postMessage("quit");
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) {
      applyEngine();
      setStatus("Ready.");
    }
  }, [ready, applyEngine]);

  const sync = () => setFen(gameRef.current.fen());

  const endText = (g: Chess) => {
    if (g.isCheckmate()) return g.turn() === "w" ? "Black mates." : "White mates.";
    if (g.isDraw()) return "Draw.";
    if (g.isCheck()) return "Check.";
    return "";
  };

  const afterEngine = () => {
    const g = gameRef.current;
    const san = g.history().at(-1);
    if (voiceOn && san) speakChess(san);
    setStatus(endText(g) || (san ? `They played ${san}` : "Your move."));
  };

  const playUci = (uci: string) => {
    const g = gameRef.current;
    if (uci === "(none)") return;
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promotion = uci.length > 4 ? uci[4] : undefined;
    try {
      g.move({ from, to, promotion: promotion ?? "q" });
      sync();
      afterEngine();
    } catch {
      setStatus("Engine move rejected.");
    }
  };

  const engineTurn = useCallback(() => {
    const g = gameRef.current;
    if (g.isGameOver() || !workerRef.current) return;
    const book = bookMove(g.history(), opening);
    if (book) {
      try {
        g.move(book);
        sync();
        afterEngine();
        return;
      } catch {
        /* engine */
      }
    }
    if (levelCfg.random > 0 && Math.random() < levelCfg.random) {
      const legal = g.moves();
      g.move(legal[Math.floor(Math.random() * legal.length)]);
      sync();
      afterEngine();
      return;
    }
    setThinking(true);
    setStatus("Thinking…");
    const w = workerRef.current;
    pendingRef.current = (uci) => {
      setThinking(false);
      playUci(uci);
    };
    const moves = uciLine(g);
    w.postMessage("ucinewgame");
    applyEngine();
    w.postMessage(moves ? `position startpos moves ${moves}` : "position startpos");
    w.postMessage("go depth " + levelCfg.depth);
  }, [applyEngine, levelCfg.depth, levelCfg.random, opening, voiceOn]);

  const afterUser = () => {
    const g = gameRef.current;
    setSelected(null);
    sync();
    setTyped("");
    if (g.isGameOver()) {
      setStatus(endText(g));
      return;
    }
    window.setTimeout(() => engineTurn(), 50);
  };

  const tryUserMove = (raw: string) => {
    const g = gameRef.current;
    if (thinking || g.isGameOver() || g.turn() !== color) return false;
    const n = normalizeMoveText(raw);
    const attempts = [raw.trim(), n, n.toUpperCase()];
    if (/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(n)) {
      attempts.push(n);
    }
    for (const a of attempts) {
      try {
        if (/^[a-h][1-8][a-h][1-8]/.test(a) && a.length >= 4) {
          g.move({
            from: a.slice(0, 2),
            to: a.slice(2, 4),
            promotion: a[4] || "q",
          });
        } else {
          g.move(a);
        }
        afterUser();
        return true;
      } catch {
        /* try next form */
      }
    }
    setStatus("Could not read that move.");
    return false;
  };

  const start = () => {
    gameRef.current.reset();
    setSelected(null);
    sync();
    setTyped("");
    setGameKey((n) => n + 1);
    setStatus("Playing.");
    if (color === "b") window.setTimeout(() => engineTurn(), 80);
  };

  useEffect(() => {
    start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playFromTo = (from: string, to: string) => {
    const g = gameRef.current;
    if (thinking || g.isGameOver() || g.turn() !== color) return false;
    try {
      g.move({ from, to, promotion: "q" });
    } catch {
      return false;
    }
    afterUser();
    return true;
  };

  const onDrop = ({
    sourceSquare,
    targetSquare,
  }: {
    sourceSquare: string;
    targetSquare: string | null;
  }) => {
    if (!targetSquare) return false;
    return playFromTo(sourceSquare, targetSquare);
  };

  const tapSquare = (square: string) => {
    if (tapLock.current) return;
    tapLock.current = true;
    queueMicrotask(() => {
      tapLock.current = false;
    });
    const g = gameRef.current;
    if (thinking || g.isGameOver() || g.turn() !== color) return;
    const piece = g.get(square as Square);
    if (!selected) {
      if (piece && piece.color === color) setSelected(square);
      else if (blind) setSelected(square);
      return;
    }
    if (selected === square) {
      setSelected(null);
      return;
    }
    if (piece && piece.color === color && !blind) {
      setSelected(square);
      return;
    }
    if (!playFromTo(selected, square)) {
      if (piece && piece.color === color) setSelected(square);
      else setSelected(null);
    }
  };

  const options = useMemo(
    () => ({
      id: "lum-vs-cpu",
      position: blind ? EMPTY : fen,
      boardOrientation: (color === "w" ? "white" : "black") as "white" | "black",
      onPieceDrop: onDrop,
      onSquareClick: ({ square }: { square: string }) => tapSquare(square),
      onPieceClick: ({ square }: { square: string | null }) => {
        if (square) tapSquare(square);
      },
      animationDurationInMs: 180,
      darkSquareStyle: { backgroundColor: theme.dark },
      lightSquareStyle: { backgroundColor: theme.light },
      squareStyles: selected
        ? {
            [selected]: { boxShadow: "inset 0 0 0 3px #fbbf24" },
            ...Object.fromEntries(
              gameRef.current
                .moves({ square: selected as Square, verbose: true })
                .map((m) => [
                  m.to,
                  {
                    background:
                      "radial-gradient(circle, rgba(251,191,36,.45) 22%, transparent 24%)",
                  },
                ])
            ),
          }
        : {},
      boardStyle: {
        width: "100%",
        height: "auto",
        aspectRatio: "1 / 1",
        rowGap: 0,
        columnGap: 0,
        alignContent: "stretch",
        borderRadius: 12,
        overflow: "hidden" as const,
        boxShadow: "0 12px 40px rgba(0,0,0,.35)",
      },
      allowDragging: !blind && !thinking && !gameRef.current.isGameOver(),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fen, color, thinking, gameKey, themeId, blind, selected]
  );

  const moveBar = (
    <div className="mb-3 space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            if (!canListen()) {
              setStatus("Speak needs Chrome (or Safari). Type the move for now.");
              return;
            }
            setListenOn(true);
            listenOnce((t) => {
              setListenOn(false);
              setTyped(t);
              tryUserMove(t);
            });
          }}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${listenOn ? "bg-[#eee9e1] text-[#2c2a27]" : "bg-[#8b85d1] text-white"}`}
        >
          {listenOn ? "Listening" : "Speak your move"}
        </button>
        <input
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") tryUserMove(typed);
          }}
          className="min-w-40 flex-1 rounded-full border border-[#524e48] bg-[#2c2a27] px-4 py-2 text-sm"
          placeholder="Or type: Nf3 / e2e4"
        />
        <button
          onClick={() => tryUserMove(typed)}
          className="rounded-full border border-[#524e48] px-4 py-2 text-sm hover:border-[#8b85d1]"
        >
          Play
        </button>
      </div>
      <div className="flex flex-wrap gap-5 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={blind}
            onChange={(e) => setBlind(e.target.checked)}
          />
          Blind board
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={voiceOn}
            onChange={(e) => setVoiceOn(e.target.checked)}
          />
          Speak their moves
        </label>
      </div>
    </div>
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(280px,420px)_1fr]">
      <div className="w-full max-w-[420px]">
        {moveBar}
        <Chessboard options={options} />
      </div>
      <div className="space-y-5">
        <label className="block text-sm">
          Board
          <select
            value={themeId}
            onChange={(e) => {
              const id = e.target.value as ThemeId;
              setThemeId(id);
              saveTheme(id);
            }}
            className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
          >
            {BOARD_THEMES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          You play
          <select
            value={color}
            onChange={(e) => setColor(e.target.value as "w" | "b")}
            className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
          >
            <option value="w">White</option>
            <option value="b">Black</option>
          </select>
        </label>
        <label className="block text-sm">
          Difficulty
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as LevelId)}
            className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
          >
            {LEVELS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Opening
          <select
            value={opening}
            onChange={(e) => setOpening(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
          >
            {OPENINGS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
        </label>
        <button
          onClick={start}
          disabled={!ready}
          className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-40"
        >
          New game
        </button>
        <p className="text-[#eee9e1]">{status}</p>
        <p className="font-mono text-xs leading-relaxed text-[#b7b0a6]">
          {gameRef.current.history().join(" ") || "—"}
        </p>
      </div>
    </div>
  );
}
