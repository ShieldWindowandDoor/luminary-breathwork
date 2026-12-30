"use client";

import { useEffect, useState } from "react";
import { Coins, Hand, Hourglass, Spade, Spline, Sprout, Star, type LucideIcon } from "lucide-react";
import { loadPatienceBests, savePatienceBest, type PatienceBests, type PatienceId } from "@/lib/patience/scores";
import { Info } from "@/components/studio/stage";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";
import StillGame from "./StillGame";
import TraceGame from "./TraceGame";
import ClockGame from "./ClockGame";
import StarGame from "./StarGame";
import PotGame from "./PotGame";
import GardenGame from "./GardenGame";
import CardsGame from "./CardsGame";

type Game = {
  id: PatienceId;
  name: string;
  Icon: LucideIcon;
  Play: (p: { onBest: (n: number) => void }) => React.ReactNode;
  best: (n: number) => string;
  how: string;
  tip: string;
  life: string;
};

const GAMES: Game[] = [
  {
    id: "still",
    name: "Do nothing",
    Icon: Hand,
    Play: StillGame,
    best: (n) => `${n} min`,
    how: "Put the phone down, or let go of the mouse. Leave it alone until the bell. Touching anything ends the round.",
    tip: "The urge to check comes in waves and passes in a few seconds. Notice it, breathe out, and let the next one come.",
    life: "Stand in a line without taking your phone out. In a 2014 study, two thirds of the men left alone in a quiet room for 15 minutes gave themselves an electric shock sooner than just sit there.",
  },
  {
    id: "trace",
    name: "Slow hand",
    Icon: Spline,
    Play: TraceGame,
    best: (n) => (n < 60 ? `${n} s clean` : `${Number((n / 60).toFixed(2))} min clean`),
    how: "Hold the dot and follow the line. The dot has a top speed. Get ahead of it and you slip back to the last mark.",
    tip: "Watch the dot instead of the end of the line. Rest your wrist and move from the elbow.",
    life: "Write one sentence by hand at half your normal speed, or wash one plate as slowly as you can.",
  },
  {
    id: "clock",
    name: "Inner clock",
    Icon: Hourglass,
    Play: ClockGame,
    best: (n) => `${n}% close`,
    how: "Press Start, then press again when you think the time is up. There’s no clock to look at.",
    tip: "Counting is allowed. For more of a challenge, count breaths instead of seconds, or don’t count at all.",
    life: "Next time you wait for a kettle or a microwave, guess the seconds left and see how far off you are.",
  },
  {
    id: "star",
    name: "Wait for the star",
    Icon: Star,
    Play: StarGame,
    best: (n) => `${n}%`,
    how: "Shapes appear after long gaps. Tap only the gold star. Other gold shapes and other stars are there to fool you.",
    tip: "Rest your finger near the screen, and look for shape and color together before you move.",
    life: "In your next conversation, wait one full breath after the other person stops before you speak.",
  },
  {
    id: "pot",
    name: "Hold out",
    Icon: Coins,
    Play: PotGame,
    best: (n) => `${n} coins`,
    how: "The pot grows slowly, then faster, and doubles if you wait to the end. You can take it at any time.",
    tip: "Look away from it. In Walter Mischel’s marshmallow studies in the 1970s, children who thought about something else waited far longer than children who stared at the treat.",
    life: "When you want to buy something, write it down and wait three days. Then decide.",
  },
  {
    id: "garden",
    name: "Garden",
    Icon: Sprout,
    Play: GardenGame,
    best: (n) => `${n}-day flower`,
    how: "Plant a seed and water it once a day. It grows on the days you water it, and takes from 3 days to a month to flower.",
    tip: "Tie it to something you already do each day, like your morning coffee. If you miss a day, it waits for you.",
    life: "Grow a real one. Radishes are ready in about four weeks, and basil does well on a windowsill.",
  },
  {
    id: "cards",
    name: "Solitaire",
    Icon: Spade,
    Play: CardsGame,
    best: (n) => `${n} ${n === 1 ? "win" : "wins"}`,
    how: "Build columns down in alternating red and black, and the four top piles up from ace to king by suit. Tap a card and it moves where it fits. Only a king can fill an empty column.",
    tip: "Turn over the hidden cards in the longest columns first. Don’t empty a column until you have a king for it.",
    life: "In Britain this game is called Patience. When you get stuck, undo and look again.",
  },
];

export default function PatienceApp() {
  const [id, setId] = useState<PatienceId>("still");
  const [bests, setBests] = useState<PatienceBests | null>(null);
  const game = GAMES.find((g) => g.id === id) ?? GAMES[0];

  useEffect(() => {
    setBests(loadPatienceBests());
    const asked = new URLSearchParams(window.location.search).get("game");
    const found = GAMES.find((g) => g.id === asked);
    if (found) setId(found.id);
  }, []);

  const mark = (score: number) => {
    setBests(savePatienceBest(id, score));
    void grantXp(dailyPracticeSource("patience"), 8);
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3" role="group" aria-label="Choose a game">
        {GAMES.map((g) => {
          const on = g.id === id;
          const best = bests?.[g.id] ?? 0;
          return (
            <button
              key={g.id}
              onClick={() => setId(g.id)}
              aria-pressed={on}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left last:col-span-2 sm:block sm:p-4 ${
                on ? "border-iris bg-iris text-white" : "border-line bg-white text-ink hover:border-iris"
              }`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:mb-3 sm:h-11 sm:w-11 ${on ? "bg-white/20" : "bg-sand"}`}>
                <g.Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-bold leading-tight">{g.name}</span>
                <span className={`mt-1 block text-sm ${on ? "text-white/85" : "text-soft"}`}>{best ? g.best(best) : "No score"}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section key={id} aria-label={game.name} className="flex min-h-[440px] flex-col rounded-[20px] bg-ink p-4 text-white sm:p-8">
          <game.Play onBest={mark} />
        </section>
        <aside className="flex flex-col gap-5 rounded-[20px] bg-sand p-6 text-body">
          <Info title="How it works">{game.how}</Info>
          <Info title="What helps">{game.tip}</Info>
          <Info title="Away from the screen">{game.life}</Info>
        </aside>
      </div>
    </div>
  );
}
