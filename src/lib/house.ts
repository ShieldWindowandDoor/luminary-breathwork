import { createClient } from "@/lib/supabase/client";
import { loadMemoryBests } from "@/lib/memory/scores";
import { loadPatienceBests } from "@/lib/patience/scores";
import { loadBests as loadChessBests } from "@/lib/chess/scores";
import { loadYogaHolds, longestHold } from "@/lib/yoga/holds";
import { loadNights, lucidCount, nightStreak } from "@/lib/dreams/log";
import { grantXp } from "@/lib/xp";
import { boardPostSource } from "@/lib/xp-catalog";

export type PostedScore = {
  user_id: string;
  game: string;
  score: number;
  unit: string;
  lower_is_better: boolean;
  display_name?: string;
};

export function localBests(): { game: string; score: number; unit: string; lower: boolean }[] {
  if (typeof window === "undefined") return [];
  const reaction = Number(localStorage.getItem("lum-reaction-v1"));
  const memory = loadMemoryBests();
  const patience = loadPatienceBests();
  const chess = loadChessBests();
  const yogaLong = longestHold(loadYogaHolds());
  const dreamNights = loadNights();
  const streak = nightStreak(dreamNights);
  const lucids = lucidCount(dreamNights);
  const rows = [
    Number.isFinite(reaction) && reaction >= 90 && reaction <= 1500
      ? { game: "reaction", score: reaction, unit: "ms", lower: true }
      : null,
    memory.span ? { game: "memory-numbers", score: memory.span, unit: "digits", lower: false } : null,
    memory.names ? { game: "memory-names", score: memory.names, unit: "names", lower: false } : null,
    memory.grid ? { game: "memory-grid", score: memory.grid, unit: "squares", lower: false } : null,
    memory.palace ? { game: "memory-palace", score: memory.palace, unit: "right", lower: false } : null,
    patience.still ? { game: "patience-still", score: patience.still, unit: "min", lower: false } : null,
    patience.trace ? { game: "patience-trace", score: patience.trace, unit: "s", lower: false } : null,
    patience.pot ? { game: "patience-pot", score: patience.pot, unit: "coins", lower: false } : null,
    patience.garden ? { game: "patience-garden", score: patience.garden, unit: "days", lower: false } : null,
    patience.cards ? { game: "patience-cards", score: patience.cards, unit: patience.cards === 1 ? "win" : "wins", lower: false } : null,
    chess.find ? { game: "chess-find", score: chess.find, unit: "hits", lower: false } : null,
    chess.color ? { game: "chess-color", score: chess.color, unit: "hits", lower: false } : null,
    chess.knight ? { game: "chess-knight", score: chess.knight, unit: "hits", lower: false } : null,
    chess.rebuild ? { game: "chess-rebuild", score: chess.rebuild, unit: "hits", lower: false } : null,
    Number(localStorage.getItem("lum-puzzle-best-v1"))
      ? {
          game: "puzzles",
          score: Number(localStorage.getItem("lum-puzzle-best-v1")),
          unit: "/12",
          lower: false,
        }
      : null,
    Number(localStorage.getItem("lum-puzzle-best-b-v1"))
      ? {
          game: "puzzles-b",
          score: Number(localStorage.getItem("lum-puzzle-best-b-v1")),
          unit: "/24",
          lower: false,
        }
      : null,
    yogaLong ? { game: "yoga-hold", score: yogaLong, unit: "s", lower: false } : null,
    streak ? { game: "dream-streak", score: streak, unit: "nights", lower: false } : null,
    lucids ? { game: "dream-lucid", score: lucids, unit: "nights", lower: false } : null,
  ];
  return rows.filter(Boolean) as { game: string; score: number; unit: string; lower: boolean }[];
}

export function gameLabel(game: string) {
  const map: Record<string, string> = {
    reaction: "Reaction",
    "memory-numbers": "Numbers span",
    "memory-names": "Names",
    "memory-grid": "Grid",
    "memory-palace": "Memory palace",
    "patience-still": "Do nothing",
    "patience-trace": "Slow hand",
    "patience-pot": "Hold out, best pot",
    "patience-garden": "Longest flower",
    "patience-cards": "Solitaire",
    "chess-find": "Find square",
    "chess-color": "Square color",
    "chess-knight": "Knight rays",
    "chess-rebuild": "Hear a game",
    puzzles: "Puzzles A",
    "puzzles-b": "Puzzles B",
    "yoga-hold": "Yoga longest hold",
    "dream-streak": "Dream streak",
    "dream-lucid": "Lucid nights",
  };
  return map[game] || game;
}

export async function saveDisplayName(name: string) {
  const supabase = createClient();
  if (!supabase) return { error: "Accounts are not connected yet." };
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "Sign in first." };
  const display_name = name.trim().slice(0, 32) || "Anonymous";
  const { error } = await supabase.from("house_profiles").upsert({
    user_id: data.user.id,
    display_name,
    updated_at: new Date().toISOString(),
  });
  return { error: error?.message };
}

export async function publishLocalBests() {
  const supabase = createClient();
  if (!supabase) return { error: "Accounts are not connected yet.", n: 0 };
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "Sign in first.", n: 0 };
  const rows = localBests();
  if (!rows.length) return { error: "Play a round first.", n: 0 };
  const { error } = await supabase.from("posted_scores").upsert(
    rows.map((row) => ({
      user_id: data.user!.id,
      game: row.game,
      score: row.score,
      unit: row.unit,
      lower_is_better: row.lower,
      updated_at: new Date().toISOString(),
    }))
  );
  if (!error) await grantXp(boardPostSource(), 10 * rows.length);
  return { error: error?.message, n: rows.length };
}

export async function loadBoard(): Promise<{ rows: PostedScore[]; error?: string }> {
  const supabase = createClient();
  if (!supabase) return { rows: [], error: "Accounts are not connected yet." };
  const { data: scores, error } = await supabase
    .from("posted_scores")
    .select("user_id, game, score, unit, lower_is_better");
  if (error) return { rows: [], error: error.message };
  const { data: profiles } = await supabase.from("house_profiles").select("user_id, display_name");
  const names = new Map((profiles || []).map((p) => [p.user_id as string, p.display_name as string]));
  return {
    rows: (scores || []).map((row) => ({
      ...row,
      score: Number(row.score),
      display_name: names.get(row.user_id as string) || "Anonymous",
    })),
  };
}