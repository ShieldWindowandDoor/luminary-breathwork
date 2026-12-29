"use client";

import { useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import { PUZZLES, type PuzzleItem } from "@/lib/puzzles/items";
import { PUZZLES_B } from "@/lib/puzzles/set-b";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const SETS: { id: string; name: string; items: PuzzleItem[]; key: string; xp: string }[] = [
  { id: "a", name: "Set A", items: PUZZLES, key: "lum-puzzle-best-v1", xp: "puzzle:set" },
  { id: "b", name: "Set B", items: PUZZLES_B, key: "lum-puzzle-best-b-v1", xp: "puzzle:set-b" },
];

export default function PuzzlesPage() {
  const [setId, setSetId] = useState("a");
  const pack = SETS.find((s) => s.id === setId) ?? SETS[0];

  return (
    <StudioShell title="Puzzles" hero="/house/lum-hero-memory.jpg">
      <p className="mb-4 max-w-xl text-soft">
        Number, letter, analogy, shape and logic puzzles, in the style of classic
        IQ questions. Finishing a set earns XP.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {SETS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSetId(s.id)}
            className={`rounded-[10px] px-4 py-2 text-sm ${
              setId === s.id ? "bg-iris text-white" : "border border-edge bg-white"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <SetRun key={pack.id} pack={pack} />
    </StudioShell>
  );
}

function SetRun({
  pack,
}: {
  pack: { name: string; items: PuzzleItem[]; key: string; xp: string };
}) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(() => {
    if (typeof window === "undefined") return 0;
    return Number(localStorage.getItem(pack.key) || 0) || 0;
  });

  const item = pack.items[i];

  const next = (choice: number) => {
    const right = choice === item.answer;
    const nextScore = score + (right ? 1 : 0);
    if (i + 1 >= pack.items.length) {
      setScore(nextScore);
      setDone(true);
      setBest((b) => {
        const n = Math.max(b, nextScore);
        localStorage.setItem(pack.key, String(n));
        return n;
      });
      void grantXp(pack.xp, 15);
      void grantXp(dailyPracticeSource("puzzles"), 8);
      return;
    }
    setScore(nextScore);
    setPick(null);
    setI(i + 1);
  };

  return (
    <div>
      <HowToPlay
        steps={[
          `${pack.items.length} questions, one answer each. There is no time limit.`,
          "Your score shows at the end. Guessing gets about one in four.",
        ]}
      />
      {done ? (
        <div className="rounded-3xl border border-line bg-white p-8">
          <p className="text-sm font-semibold text-iris">
            {pack.name} complete
          </p>
          <p className="mt-2 text-4xl font-light">
            {score} / {pack.items.length}
          </p>
          <p className="mt-2 text-soft">
            Your best: {best} / {pack.items.length}. Guessing
            gets about one in four.
          </p>
          <button
            onClick={() => {
              setI(0);
              setScore(0);
              setDone(false);
              setPick(null);
            }}
            className="mt-6 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
          >
            Again
          </button>
        </div>
      ) : (
        <div className="rounded-3xl border border-line bg-white p-8">
          <p className="text-sm font-semibold text-iris">
            {item.kind} · {i + 1} / {pack.items.length}
          </p>
          <h2 className="mt-3 text-2xl font-medium leading-snug">{item.prompt}</h2>
          <div className="mt-6 flex flex-col gap-2">
            {item.choices.map((c, n) => (
              <button
                key={c}
                onClick={() => setPick(n)}
                className={`rounded-2xl border px-4 py-3 text-left ${
                  pick === n ? "border-iris bg-iris-soft" : "border-line"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            disabled={pick == null}
            onClick={() => pick != null && next(pick)}
            className="mt-6 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
