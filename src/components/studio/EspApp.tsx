"use client";

import { useState } from "react";
import { SCENES, ZENER, type ZenerId } from "@/lib/esp/scenes";
import HowToPlay from "@/components/studio/HowToPlay";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const pill =
  "rounded-[10px] border border-edge px-3 py-1.5 text-sm hover:border-ink";
const pillOn = "rounded-[10px] bg-iris px-3 py-1.5 text-sm font-semibold text-white";
const btn =
  "rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white hover:bg-iris-deep";
const ghost =
  "rounded-[10px] border border-edge bg-white px-5 py-2 text-sm text-ink hover:border-ink";

type Mode = "zener" | "boxes" | "impressions";

const HELP: Record<Mode, string[]> = {
  zener: [
    "Pick one of the five symbols.",
    "The computer then draws a card at random and shows you what it was.",
    "Luck alone gets one in five. Do at least 25 before you read much into your score.",
  ],
  boxes: [
    "Tap the box you think is hiding the mark.",
    "The right box lights up. Luck alone gets one in four.",
  ],
  impressions: [
    "The computer picks a scene and keeps it hidden. Write down any colors, shapes or places that come to mind.",
    "Then reveal the scene and compare.",
  ],
};

function chanceLine(hits: number, trials: number, p: number) {
  if (!trials) return "Make your first guess.";
  const expected = trials * p;
  const rate = (hits / trials) * 100;
  return `${hits} / ${trials} (${rate.toFixed(0)}%). Luck would get about ${expected.toFixed(1)}.`;
}

export default function EspApp() {
  const [mode, setMode] = useState<Mode>("zener");

  return (
    <div>
      <p className="mb-5 max-w-xl text-soft">
        Guess what the computer is hiding. Your score is shown next to what luck alone would get.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button className={mode === "zener" ? pillOn : pill} onClick={() => setMode("zener")}>
          Zener
        </button>
        <button className={mode === "boxes" ? pillOn : pill} onClick={() => setMode("boxes")}>
          Four boxes
        </button>
        <button
          className={mode === "impressions" ? pillOn : pill}
          onClick={() => setMode("impressions")}
        >
          Impressions
        </button>
      </div>
      <HowToPlay key={mode} steps={HELP[mode]} />
      {mode === "zener" && <ZenerDrill />}
      {mode === "boxes" && <BoxesDrill />}
      {mode === "impressions" && <ImpressionsDrill />}
    </div>
  );
}

function ZenerDrill() {
  const [trial, setTrial] = useState(0);
  const [hits, setHits] = useState(0);
  const [last, setLast] = useState<string>("");

  const guess = (id: ZenerId) => {
    const target = ZENER[Math.floor(Math.random() * 5)].id;
    const ok = id === target;
    setHits((h) => h + (ok ? 1 : 0));
    setLast(
      ok
        ? `You got it: ${id}.`
        : `It was ${target}. You picked ${id}.`
    );
    setTrial((t) => t + 1);
    void grantXp(dailyPracticeSource("esp"), 8);
  };

  return (
    <div>
      <p className="mb-3 text-sm text-soft">
        Which card comes next?
      </p>
      <div className="mb-4 grid grid-cols-5 gap-2">
        {ZENER.map((z) => (
          <button
            key={z.id}
            onClick={() => guess(z.id)}
            className="aspect-square rounded-2xl border border-line bg-white text-3xl hover:border-iris"
            aria-label={z.id}
          >
            {z.mark}
          </button>
        ))}
      </div>
      <p className="text-iris">{chanceLine(hits, trial, 0.2)}</p>
      {last && <p className="mt-2 text-ink">{last}</p>}
    </div>
  );
}

function BoxesDrill() {
  const [trial, setTrial] = useState(0);
  const [hits, setHits] = useState(0);
  const [flash, setFlash] = useState<number | null>(null);

  const pick = (i: number) => {
    const prize = Math.floor(Math.random() * 4);
    const ok = i === prize;
    setHits((h) => h + (ok ? 1 : 0));
    void grantXp(dailyPracticeSource("esp"), 8);
    setFlash(prize);
    window.setTimeout(() => {
      setFlash(null);
      setTrial((t) => t + 1);
    }, 700);
  };

  return (
    <div>
      <p className="mb-3 text-sm text-soft">
        One of these boxes is hiding the mark.
      </p>
      <div className="grid max-w-md grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            onClick={() => flash == null && pick(i)}
            className={`h-28 rounded-2xl border text-xl ${
              flash === i
                ? "border-iris bg-iris text-white"
                : "border-line bg-white"
            }`}
          >
            {flash === i ? "Here" : i + 1}
          </button>
        ))}
      </div>
      <p className="mt-4 text-iris">{chanceLine(hits, trial, 0.25)}</p>
    </div>
  );
}

function ImpressionsDrill() {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [scene, setScene] = useState("");

  const seal = () => {
    setScene(SCENES[Math.floor(Math.random() * SCENES.length)]);
    setNotes("");
    setOpen(false);
  };

  return (
    <div>
      <p className="mb-3 text-sm text-soft">
        Describe a hidden scene, then see how close you were.
      </p>
      {!scene && (
        <button className={btn} onClick={seal}>
          Hide a scene
        </button>
      )}
      {scene && !open && (
        <>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-32 w-full rounded-xl border border-edge bg-paper p-3"
            placeholder="Colors, shapes, places"
          />
          <button className={`${btn} mt-3`} onClick={() => setOpen(true)}>
            Reveal the scene
          </button>
        </>
      )}
      {open && (
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-sm font-semibold text-iris">
            The scene
          </p>
          <p className="mt-2 text-lg">{scene}</p>
          {notes && (
            <p className="mt-4 text-sm text-soft">You wrote: {notes}</p>
          )}
          <button className={`${ghost} mt-4`} onClick={seal}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
