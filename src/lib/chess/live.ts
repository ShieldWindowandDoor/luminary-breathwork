import { Chess } from "chess.js";
import { createClient } from "@/lib/supabase/client";

export const LIVE_CLOCK_MS = 10 * 60 * 1000;

export type ChessStatus =
  | "waiting"
  | "playing"
  | "white_won"
  | "black_won"
  | "draw"
  | "aborted";

export type ChessGameRow = {
  id: string;
  code: string;
  white_id: string | null;
  black_id: string | null;
  fen: string;
  pgn: string;
  last_uci: string | null;
  turn: "w" | "b";
  status: ChessStatus;
  white_ms: number;
  black_ms: number;
  turn_started_at: string | null;
  created_at: string;
  updated_at: string;
};

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeGameCode() {
  return Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join(
    ""
  );
}

export function myColor(row: ChessGameRow, userId: string): "w" | "b" | null {
  if (row.white_id === userId) return "w";
  if (row.black_id === userId) return "b";
  return null;
}

export function isOver(status: ChessStatus) {
  return status !== "waiting" && status !== "playing";
}

function client() {
  const supabase = createClient();
  if (!supabase) throw new Error("Accounts are not connected yet.");
  return supabase;
}

export async function loadGameByCode(code: string) {
  const supabase = client();
  const { data, error } = await supabase
    .from("chess_games")
    .select("*")
    .eq("code", code.toUpperCase())
    .maybeSingle();
  return { row: (data as ChessGameRow | null) ?? null, error: error?.message };
}

export async function listOpenSeats() {
  const supabase = client();
  const { data, error } = await supabase
    .from("chess_games")
    .select("*")
    .eq("status", "waiting")
    .order("created_at", { ascending: false })
    .limit(24);
  return { rows: (data as ChessGameRow[]) || [], error: error?.message };
}

export async function createLiveGame(color: "w" | "b") {
  const supabase = client();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { error: "Sign in first.", row: null as ChessGameRow | null };
  const start = new Chess();
  for (let i = 0; i < 6; i++) {
    const code = makeGameCode();
    const insert = {
      code,
      white_id: color === "w" ? auth.user.id : null,
      black_id: color === "b" ? auth.user.id : null,
      fen: start.fen(),
      pgn: "",
      turn: "w" as const,
      status: "waiting" as const,
      white_ms: LIVE_CLOCK_MS,
      black_ms: LIVE_CLOCK_MS,
    };
    const { data, error } = await supabase.from("chess_games").insert(insert).select("*").single();
    if (!error) return { row: data as ChessGameRow, error: undefined };
    if (error.code !== "23505") return { row: null, error: error.message };
  }
  return { row: null, error: "Could not mint a join code." };
}

export async function joinLiveGame(code: string) {
  const supabase = client();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { error: "Sign in first.", row: null as ChessGameRow | null };
  const found = await loadGameByCode(code);
  if (found.error) return { error: found.error, row: null };
  if (!found.row) return { error: "No game with that code.", row: null };
  const row = found.row;
  const uid = auth.user.id;
  if (row.white_id === uid || row.black_id === uid) return { row, error: undefined };
  if (row.status !== "waiting") return { error: "That game already started.", row: null };
  if (row.white_id && row.black_id) return { error: "Both seats are taken.", row: null };
  if (row.white_id === uid || row.black_id === uid) return { row, error: undefined };

  const patch: Partial<ChessGameRow> = {
    status: "playing",
    turn_started_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  if (!row.black_id) patch.black_id = uid;
  else patch.white_id = uid;

  const { data, error } = await supabase
    .from("chess_games")
    .update(patch)
    .eq("id", row.id)
    .eq("status", "waiting")
    .select("*")
    .maybeSingle();
  if (error) return { error: error.message, row: null };
  if (!data) return { error: "Someone else sat down first.", row: null };
  return { row: data as ChessGameRow, error: undefined };
}

export async function abortLiveGame(id: string) {
  const supabase = client();
  const { error } = await supabase
    .from("chess_games")
    .update({ status: "aborted", updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "waiting");
  return { error: error?.message };
}

export async function resignLiveGame(row: ChessGameRow, userId: string) {
  const color = myColor(row, userId);
  if (!color || row.status !== "playing") return { error: "You cannot resign this game." };
  const supabase = client();
  const status: ChessStatus = color === "w" ? "black_won" : "white_won";
  const { data, error } = await supabase
    .from("chess_games")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", row.id)
    .eq("status", "playing")
    .select("*")
    .maybeSingle();
  if (error) return { error: error.message, row: null as ChessGameRow | null };
  return { row: (data as ChessGameRow) || row, error: undefined };
}

function applyClock(row: ChessGameRow, now: number) {
  let white_ms = row.white_ms;
  let black_ms = row.black_ms;
  if (row.status === "playing" && row.turn_started_at) {
    const elapsed = now - new Date(row.turn_started_at).getTime();
    if (row.turn === "w") white_ms -= elapsed;
    else black_ms -= elapsed;
  }
  return { white_ms, black_ms };
}

export function remainingMs(row: ChessGameRow, side: "w" | "b", now = Date.now()) {
  const { white_ms, black_ms } = applyClock(row, now);
  return side === "w" ? white_ms : black_ms;
}

export async function pushLiveMove(row: ChessGameRow, from: string, to: string, userId: string) {
  const color = myColor(row, userId);
  if (!color) return { error: "You are not seated.", row: null as ChessGameRow | null };
  if (row.status !== "playing") return { error: "Game is not in play.", row: null };
  if (row.turn !== color) return { error: "Not your turn.", row: null };

  const now = Date.now();
  let { white_ms, black_ms } = applyClock(row, now);
  if (white_ms <= 0) {
    return finishByTime(row, "black_won");
  }
  if (black_ms <= 0) {
    return finishByTime(row, "white_won");
  }

  const g = new Chess(row.fen);
  let move;
  try {
    move = g.move({ from, to, promotion: "q" });
  } catch {
    return { error: "Illegal move.", row: null };
  }
  if (!move) return { error: "Illegal move.", row: null };

  let status: ChessStatus = "playing";
  if (g.isCheckmate()) status = color === "w" ? "white_won" : "black_won";
  else if (g.isDraw()) status = "draw";

  const supabase = client();
  const { data, error } = await supabase
    .from("chess_games")
    .update({
      fen: g.fen(),
      pgn: g.pgn(),
      last_uci: `${from}${to}${move.promotion || ""}`,
      turn: g.turn(),
      status,
      white_ms,
      black_ms,
      turn_started_at: status === "playing" ? new Date(now).toISOString() : row.turn_started_at,
      updated_at: new Date(now).toISOString(),
    })
    .eq("id", row.id)
    .eq("fen", row.fen)
    .eq("status", "playing")
    .select("*")
    .maybeSingle();
  if (error) return { error: error.message, row: null };
  if (!data) return { error: "Position changed. Try again.", row: null };
  return { row: data as ChessGameRow, error: undefined };
}

async function finishByTime(row: ChessGameRow, status: ChessStatus) {
  const supabase = client();
  const { data, error } = await supabase
    .from("chess_games")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", row.id)
    .eq("status", "playing")
    .select("*")
    .maybeSingle();
  if (error) return { error: error.message, row: null as ChessGameRow | null };
  return { row: (data as ChessGameRow) || row, error: undefined };
}

export function subscribeLiveGame(code: string, onRow: (row: ChessGameRow) => void) {
  const supabase = client();
  const channel = supabase
    .channel(`chess:${code}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "chess_games", filter: `code=eq.${code}` },
      (payload) => {
        const next = (payload.new || payload.old) as ChessGameRow | undefined;
        if (next?.code) onRow(next);
      }
    )
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}

export async function namesFor(ids: (string | null | undefined)[]) {
  const supabase = client();
  const unique = [...new Set(ids.filter((id): id is string => Boolean(id)))];
  if (!unique.length) return {} as Record<string, string>;
  const { data } = await supabase.from("house_profiles").select("user_id, display_name").in("user_id", unique);
  const map: Record<string, string> = {};
  for (const row of data || []) map[row.user_id] = row.display_name;
  return map;
}
