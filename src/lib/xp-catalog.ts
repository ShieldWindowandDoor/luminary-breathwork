/** House XP: one ledger on the signed-in account, every room writes into it. */

export const XP_RULES = [
  {
    amount: 50,
    when: "Win a live chess game against a person",
  },
  {
    amount: 20,
    when: "Draw a live chess game",
  },
  {
    amount: 10,
    when: "Finish a live chess game (loss still counts)",
  },
  {
    amount: 25,
    when: "Pass a knowledge gate (law, psychic, mediumship, Christos, or dreams chapter)",
  },
  {
    amount: 15,
    when: "Finish the puzzle set (once)",
  },
  {
    amount: 25,
    when: "Mark a lucid night (once)",
  },
  {
    amount: 30,
    when: "Seven mornings in a row on the dream log (once)",
  },
  {
    amount: 12,
    when: "Beat a yoga hold mark on a pose (30s through 2, 30, 40, 50, and 60 minutes)",
  },
  {
    amount: 15,
    when: "Earn a yoga hold badge (15–80 XP, once per badge)",
  },
  {
    amount: 10,
    when: "Post scores to the house board (once per day, 10 XP per score)",
  },
  {
    amount: 8,
    when: "Practice a room (once per room per day)",
  },
] as const;

export function dailyPracticeSource(room: string, day = new Date()) {
  return `practice:${room}:${day.toISOString().slice(0, 10)}`;
}

export function chessLiveXp(result: "win" | "draw" | "loss") {
  if (result === "win") return 50;
  if (result === "draw") return 20;
  return 10;
}

export function chessLiveSource(gameId: string) {
  return `chess:live:${gameId}`;
}

export function boardPostSource(day = new Date()) {
  return `post-board:${day.toISOString().slice(0, 10)}`;
}
