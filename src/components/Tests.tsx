"use client";

import { useState, type ComponentType } from "react";
import { useDerivedStats } from "@/lib/store";
import { ScreenTitle } from "./ui/controls";
import Stage from "./ui/Stage";
import BoltTest from "./tests/BoltTest";
import Co2Test from "./tests/Co2Test";
import BreathRateTest from "./tests/BreathRateTest";

const TESTS: { id: string; title: string; about: string; time: string; Test: ComponentType }[] = [
  {
    id: "bolt",
    title: "BOLT test",
    about:
      "Breathe out normally, pinch your nose and time how long it is until you first feel like breathing. It shows how easily carbon dioxide sets off the urge to breathe.",
    time: "Under a minute",
    Test: BoltTest,
  },
  {
    id: "co2",
    title: "Long breath out",
    about:
      "Fill your lungs, then let the air go as slowly as you can. It shows how much control you have over your breath out.",
    time: "About a minute",
    Test: Co2Test,
  },
  {
    id: "breath_rate",
    title: "Breath rate",
    about: "Count your breaths for a minute while you sit still. Take it before you practice, while you are rested.",
    time: "One minute",
    Test: BreathRateTest,
  },
];

export default function Tests() {
  const [active, setActive] = useState<string | null>(null);
  const stats = useDerivedStats();
  const current = TESTS.find((t) => t.id === active);

  if (current) {
    return (
      <div>
        <button
          onClick={() => setActive(null)}
          className="mb-3 font-semibold text-iris underline underline-offset-4"
        >
          All tests
        </button>
        <Stage>
          <div className="flex min-h-[620px] flex-col py-6">
            <current.Test />
          </div>
        </Stage>
      </div>
    );
  }

  const best: Record<string, string> = {
    bolt: stats.bestBolt ? `Best ${stats.bestBolt.toFixed(1)} seconds` : "",
    co2: stats.bestCo2 ? `Best ${stats.bestCo2.toFixed(1)} seconds` : "",
  };

  return (
    <div>
      <ScreenTitle title="Tests">
        Take these about once a week, at the same time of day, and watch how they change.
      </ScreenTitle>
      <div className="space-y-3">
        {TESTS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className="block w-full rounded-2xl border border-line bg-white p-5 text-left hover:border-iris md:p-6"
          >
            <span className="block font-display text-2xl font-semibold">{t.title}</span>
            <span className="mt-1.5 block max-w-2xl text-body">{t.about}</span>
            <span className="mt-3 block font-semibold text-iris">{best[t.id] || t.time}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
