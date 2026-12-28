"use client";

import { useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import { PUZZLES } from "@/lib/puzzles/items";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const KEY = "lum-puzzle-best-v1";

export default function PuzzlesPage() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(() => {
    if (typeof window === "undefined") return 0;
    return Number(localStorage.getItem(KEY) || 0) || 0;
  });

  const item = PUZZLES[i];

  const next = (choice: number) => {
    const right = choice === item.answer;
    const nextScore = score + (right ? 1 : 0);
    if (i + 1 >= PUZZLES.length) {
      setScore(nextScore);
      setDone(true);
      setBest((b) => {
        const n = Math.max(b, nextScore);
        localStorage.setItem(KEY, String(n));
        return n;
      });
      void grantXp("puzzle:set", 15);
      void grantXp(dailyPracticeSource("puzzles"), 8);
      return;
    }
    setScore(nextScore);
    setPick(null);
    setI(i + 1);
  };

  return (
    <StudioShell title="Puzzles" hero="/house/lum-aether-memory.jpg">
      <p className="mb-4 max-w-xl text-[#b7b0a6]">
        A short pattern test: number, letter, analogy, space, logic. It is in
        the family of IQ items. It is not a licensed IQ exam, not a diagnosis,
        and not a ticket to a degree of light by itself — though finishing it
        writes XP on You.
      </p>
      <HowToPlay
        steps={[
          "Twelve items. Pick one answer each.",
          "No timer. Accuracy over rush.",
          "Score is hits out of twelve. Chance is about three.",
          "Best stays on this device until you post from You.",
        ]}
      />
      {done ? (
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
            Set complete
          </p>
          <p className="mt-2 text-4xl font-light">
            {score} / {PUZZLES.length}
          </p>
          <p className="mt-2 text-[#b7b0a6]">
            Best on this device: {best} / {PUZZLES.length}. This is a house
            puzzle, not an official IQ number.
          </p>
          <button
            onClick={() => {
              setI(0);
              setScore(0);
              setDone(false);
              setPick(null);
            }}
            className="mt-6 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Again
          </button>
        </div>
      ) : (
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
            {item.kind} · {i + 1} / {PUZZLES.length}
          </p>
          <h2 className="mt-3 text-2xl font-medium leading-snug">{item.prompt}</h2>
          <div className="mt-6 flex flex-col gap-2">
            {item.choices.map((c, n) => (
              <button
                key={c}
                onClick={() => setPick(n)}
                className={`rounded-2xl border px-4 py-3 text-left ${
                  pick === n ? "border-[#8b85d1] bg-[#8b85d1]/20" : "border-[#524e48]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            disabled={pick == null}
            onClick={() => pick != null && next(pick)}
            className="mt-6 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-40"
          >
            Lock in
          </button>
        </div>
      )}
    </StudioShell>
  );
}
