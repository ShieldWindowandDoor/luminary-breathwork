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
    when: "Finish a live chess game, even if you lose",
  },
  {
    amount: 25,
    when: "Pass a chapter quiz in any course",
  },
  {
    amount: 15,
    when: "Finish a puzzle set (once per set)",
  },
  {
    amount: 15,
    when: "Earn a dream badge (15–40 XP, once per badge)",
  },
  {
    amount: 12,
    when: "Reach a new time mark in a yoga pose",
  },
  {
    amount: 15,
    when: "Earn a yoga hold badge (15–80 XP, once per badge)",
  },
  {
    amount: 10,
    when: "Post scores to the scoreboard (once a day, 10 XP per score)",
  },
  {
    amount: 8,
    when: "Practice in a room (once per room per day)",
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
