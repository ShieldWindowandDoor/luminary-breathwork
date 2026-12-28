"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import AuthPanel from "@/components/AuthPanel";
import { BOARD_THEMES, loadTheme, type ThemeId } from "@/lib/chess/themes";
import {
  abortLiveGame,
  createLiveGame,
  isOver,
  joinLiveGame,
  listOpenSeats,
  loadGameByCode,
  myColor,
  namesFor,
  pushLiveMove,
  remainingMs,
  resignLiveGame,
  subscribeLiveGame,
  type ChessGameRow,
} from "@/lib/chess/live";
import { chessLiveSource, chessLiveXp } from "@/lib/xp-catalog";
import { grantXp } from "@/lib/xp";

function fmtClock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

function statusText(row: ChessGameRow) {
  if (row.status === "waiting") return "Waiting for someone to sit down.";
  if (row.status === "white_won") return "White wins.";
  if (row.status === "black_won") return "Black wins.";
  if (row.status === "draw") return "Draw.";
  if (row.status === "aborted") return "Game cancelled.";
  return row.turn === "w" ? "White to move." : "Black to move.";
}

export default function HumanGame({ initialCode }: { initialCode?: string }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [row, setRow] = useState<ChessGameRow | null>(null);
  const [open, setOpen] = useState<ChessGameRow[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [joinCode, setJoinCode] = useState(initialCode || "");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [themeId] = useState<ThemeId>(() => (typeof window === "undefined" ? "olive" : loadTheme()));
  const [selected, setSelected] = useState<string | null>(null);
  const [blind, setBlind] = useState(false);
  const EMPTY = "8/8/8/8/8/8/8/8 w - - 0 1";
  const tapLock = useRef(false);
  const awarded = useRef<string | null>(null);
  const theme = BOARD_THEMES.find((t) => t.id === themeId) ?? BOARD_THEMES[0];

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setReady(true);
      return;
    }
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const refreshOpen = useCallback(async () => {
    try {
      const { rows, error } = await listOpenSeats();
      if (error) setNote(error);
      else setOpen(rows);
    } catch (e) {
      setNote(e instanceof Error ? e.message : "Could not list games.");
    }
  }, []);

  useEffect(() => {
    if (user) refreshOpen();
  }, [user, refreshOpen]);

  useEffect(() => {
    if (!user || !initialCode) return;
    joinLiveGame(initialCode).then((r) => {
      if (r.error) setNote(r.error);
      if (r.row) setRow(r.row);
    });
  }, [user, initialCode]);

  useEffect(() => {
    if (!row?.code) return;
    const stop = subscribeLiveGame(row.code, setRow);
    const poll = window.setInterval(() => {
      loadGameByCode(row.code).then((r) => {
        if (r.row) setRow(r.row);
      });
    }, 2500);
    return () => {
      stop();
      window.clearInterval(poll);
    };
  }, [row?.code]);

  useEffect(() => {
    const ids = [row?.white_id, row?.black_id, ...open.map((g) => g.white_id), ...open.map((g) => g.black_id)];
    namesFor(ids).then(setNames).catch(() => undefined);
  }, [row, open]);

  useEffect(() => {
    if (row?.status !== "playing") return;
    const t = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(t);
  }, [row?.status]);

  useEffect(() => {
    if (!user || !row || !isOver(row.status) || row.status === "aborted") return;
    if (awarded.current === row.id) return;
    const color = myColor(row, user.id);
    if (!color) return;
    awarded.current = row.id;
    const won =
      (row.status === "white_won" && color === "w") || (row.status === "black_won" && color === "b");
    const result = row.status === "draw" ? "draw" : won ? "win" : "loss";
    grantXp(chessLiveSource(row.id), chessLiveXp(result)).catch(() => undefined);
  }, [row, user]);

  const color = user && row ? myColor(row, user.id) : null;
  const game = useMemo(() => {
    try {
      return new Chess(row?.fen);
    } catch {
      return new Chess();
    }
  }, [row?.fen]);

  const playFromTo = async (from: string, to: string) => {
    if (!row || !user || !color) return false;
    if (row.status !== "playing" || row.turn !== color) return false;
    const { row: next, error } = await pushLiveMove(row, from, to, user.id);
    if (error) setNote(error);
    if (next) {
      setRow(next);
      setSelected(null);
      return true;
    }
    return false;
  };

  const tapSquare = (square: string) => {
    if (tapLock.current) return;
    tapLock.current = true;
    queueMicrotask(() => {
      tapLock.current = false;
    });
    if (!color || row?.status !== "playing" || game.turn() !== color) return;
    const piece = game.get(square as Square);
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
    void playFromTo(selected, square);
  };

  const options = useMemo(
    () => ({
      id: "lum-vs-human",
      position: blind ? EMPTY : game.fen(),
      boardOrientation: (color === "b" ? "black" : "white") as "white" | "black",
      onPieceDrop: ({
        sourceSquare,
        targetSquare,
      }: {
        sourceSquare: string;
        targetSquare: string | null;
      }) => {
        if (!targetSquare) return false;
        void playFromTo(sourceSquare, targetSquare);
        return true;
      },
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
      allowDragging: Boolean(color) && row?.status === "playing" && game.turn() === color && !blind,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [game.fen(), color, selected, row?.status, themeId, blind]
  );

  const share =
    typeof window !== "undefined" && row
      ? `${window.location.origin}/chess/live/${row.code}`
      : "";

  if (!ready) return <p className="text-[#b7b0a6]">Checking your seat…</p>;
  if (!user) {
    return (
      <div className="max-w-xl space-y-4">
        <p className="text-[#b7b0a6]">
          Sign in on this house, then sit across from another signed-in person.
        </p>
        <AuthPanel />
      </div>
    );
  }

  if (!row) {
    const mine = open.filter((g) => g.white_id === user.id || g.black_id === user.id);
    const theirs = open.filter((g) => g.white_id !== user.id && g.black_id !== user.id);
    return (
      <div className="space-y-8">
        <p className="max-w-xl text-[#b7b0a6]">
          Create a table, share the code or link, and play when they sit. Clocks are 10
          minutes each. XP lands on your house ledger when the game ends.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              const r = await createLiveGame("w");
              setBusy(false);
              if (r.error) setNote(r.error);
              if (r.row) setRow(r.row);
            }}
            className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-40"
          >
            Create as white
          </button>
          <button
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              const r = await createLiveGame("b");
              setBusy(false);
              if (r.error) setNote(r.error);
              if (r.row) setRow(r.row);
            }}
            className="rounded-full border border-[#524e48] px-5 py-2 text-sm hover:border-[#6d675f] disabled:opacity-40"
          >
            Create as black
          </button>
        </div>
        <div className="flex max-w-md flex-wrap gap-2">
          <input
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
            placeholder="Join code"
            className="min-w-40 flex-1 rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 uppercase tracking-widest"
          />
          <button
            disabled={busy || joinCode.trim().length < 4}
            onClick={async () => {
              setBusy(true);
              const r = await joinLiveGame(joinCode.trim());
              setBusy(false);
              if (r.error) setNote(r.error);
              if (r.row) setRow(r.row);
            }}
            className="rounded-full border border-[#524e48] px-5 py-2 text-sm hover:border-[#6d675f]"
          >
            Sit down
          </button>
        </div>
        {note && <p className="text-sm text-[#eee9e1]">{note}</p>}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-medium">Open tables</h2>
            <button onClick={refreshOpen} className="text-sm text-[#b4aee0]">
              Refresh
            </button>
          </div>
          {theirs.length === 0 && mine.length === 0 ? (
            <p className="text-[#b7b0a6]">None waiting. Make one.</p>
          ) : (
            <ul className="space-y-2">
              {mine.map((g) => (
                <li
                  key={g.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#524e48] bg-[#3a3733] px-4 py-3"
                >
                  <span>
                    Your table {g.code} — waiting for {g.white_id ? "black" : "white"}
                  </span>
                  <button className="text-sm text-[#b4aee0]" onClick={() => setRow(g)}>
                    Open
                  </button>
                </li>
              ))}
              {theirs.map((g) => (
                <li
                  key={g.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#524e48] bg-[#3a3733] px-4 py-3"
                >
                  <span>
                    {g.code} · {names[g.white_id || g.black_id || ""] || "Someone"} wants{" "}
                    {g.white_id ? "black" : "white"}
                  </span>
                  <button
                    className="rounded-full bg-[#8b85d1] px-4 py-1 text-sm text-white"
                    onClick={async () => {
                      const r = await joinLiveGame(g.code);
                      if (r.error) setNote(r.error);
                      if (r.row) setRow(r.row);
                    }}
                  >
                    Sit
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  const whiteName = row.white_id ? names[row.white_id] || "White" : "Empty";
  const blackName = row.black_id ? names[row.black_id] || "Black" : "Empty";
  const whiteClock = remainingMs(row, "w", now);
  const blackClock = remainingMs(row, "b", now);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(280px,420px)_1fr]">
      <div className="w-full max-w-[420px]">
        <Chessboard options={options} />
      </div>
      <div className="space-y-4">
        <p className="font-mono text-2xl tracking-[0.3em] text-[#eee9e1]">{row.code}</p>
        <p className="text-[#b7b0a6]">{statusText(row)}</p>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={blind} onChange={(e) => setBlind(e.target.checked)} />
          Blind board — tap from, then to. Pieces stay off the picture.
        </label>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className={`rounded-2xl border border-[#524e48] p-3 ${row.turn === "w" && row.status === "playing" ? "bg-[#3a3733]" : ""}`}>
            <p className="text-[#b7b0a6]">White</p>
            <p className="text-lg">{whiteName}</p>
            <p className="font-mono text-xl">{fmtClock(whiteClock)}</p>
          </div>
          <div className={`rounded-2xl border border-[#524e48] p-3 ${row.turn === "b" && row.status === "playing" ? "bg-[#3a3733]" : ""}`}>
            <p className="text-[#b7b0a6]">Black</p>
            <p className="text-lg">{blackName}</p>
            <p className="font-mono text-xl">{fmtClock(blackClock)}</p>
          </div>
        </div>
        {share && (
          <button
            className="rounded-full border border-[#524e48] px-4 py-2 text-sm hover:border-[#6d675f]"
            onClick={() => {
              void navigator.clipboard.writeText(share);
              setNote("Link copied.");
            }}
          >
            Copy invite link
          </button>
        )}
        <div className="flex flex-wrap gap-2">
          {row.status === "waiting" && (
            <button
              className="rounded-full border border-[#524e48] px-4 py-2 text-sm"
              onClick={async () => {
                await abortLiveGame(row.id);
                setRow(null);
              }}
            >
              Cancel table
            </button>
          )}
          {row.status === "playing" && color && (
            <button
              className="rounded-full border border-[#524e48] px-4 py-2 text-sm"
              onClick={async () => {
                const r = await resignLiveGame(row, user.id);
                if (r.error) setNote(r.error);
                if (r.row) setRow(r.row);
              }}
            >
              Resign
            </button>
          )}
          <button
            className="rounded-full border border-[#524e48] px-4 py-2 text-sm"
            onClick={() => setRow(null)}
          >
            Back to tables
          </button>
        </div>
        {note && <p className="text-sm text-[#eee9e1]">{note}</p>}
        <p className="font-mono text-xs leading-relaxed text-[#b7b0a6]">
          {game.history().join(" ") || row.pgn || "—"}
        </p>
      </div>
    </div>
  );
}
