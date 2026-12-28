"use client";

import { useState } from "react";
import { SCENES, ZENER, type ZenerId } from "@/lib/esp/scenes";
import HowToPlay from "@/components/studio/HowToPlay";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const pill =
  "rounded-full border border-[#524e48] px-3 py-1.5 text-sm hover:border-[#6d675f]";
const pillOn = "rounded-full bg-[#8b85d1] px-3 py-1.5 text-sm font-semibold text-white";
const btn =
  "rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:bg-[#7a74c4]";
const ghost =
  "rounded-full border border-[#524e48] bg-[#3a3733] px-5 py-2 text-sm text-[#eee9e1] hover:border-[#6d675f]";

type Mode = "zener" | "boxes" | "impressions";

const HELP: Record<Mode, string[]> = {
  zener: [
    "Pick one of the five marks. That locks your guess.",
    "The computer then draws a mark. 1 in 5 is chance.",
    "Your hit rate is compared to that. A few hits in a row is normal luck.",
  ],
  boxes: [
    "Tap one of the four boxes. That locks your guess.",
    "Then the box that had the mark lights up. Chance is 1 in 4.",
  ],
  impressions: [
    "Press Seal a target. Write whatever you get — color, shape, place.",
    "Then press Open target and compare. Nothing is scored.",
  ],
};

function chanceLine(hits: number, trials: number, p: number) {
  if (!trials) return "No trials yet.";
  const expected = trials * p;
  const rate = (hits / trials) * 100;
  return `${hits} / ${trials} (${rate.toFixed(0)}%). Chance would be about ${expected.toFixed(1)}.`;
}

export default function EspApp() {
  const [mode, setMode] = useState<Mode>("zener");

  return (
    <div>
      <p className="mb-5 max-w-xl text-[#b7b0a6]">
        A computer is useful here because it can hide the target until you lock
        a guess. These are practice protocols, scored against chance — not proof
        of a sixth sense.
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
        ? `Hit. It was ${id}.`
        : `Miss. You said ${id}; it was ${target}.`
    );
    setTrial((t) => t + 1);
    void grantXp(dailyPracticeSource("esp"), 8);
  };

  return (
    <div>
      <p className="mb-3 text-sm text-[#b7b0a6]">
        Five marks. Chance is 1 in 5. Lock a guess; the card is drawn after.
      </p>
      <div className="mb-4 grid grid-cols-5 gap-2">
        {ZENER.map((z) => (
          <button
            key={z.id}
            onClick={() => guess(z.id)}
            className="aspect-square rounded-2xl border border-[#524e48] bg-[#3a3733] text-3xl hover:border-[#8b85d1]"
            aria-label={z.id}
          >
            {z.mark}
          </button>
        ))}
      </div>
      <p className="text-[#b4aee0]">{chanceLine(hits, trial, 0.2)}</p>
      {last && <p className="mt-2 text-[#eee9e1]">{last}</p>}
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
      <p className="mb-3 text-sm text-[#b7b0a6]">
        One of four holds the mark. Chance is 1 in 4.
      </p>
      <div className="grid max-w-md grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            onClick={() => flash == null && pick(i)}
            className={`h-28 rounded-2xl border text-xl ${
              flash === i
                ? "border-[#8b85d1] bg-[#8b85d1] text-white"
                : "border-[#524e48] bg-[#3a3733]"
            }`}
          >
            {flash === i ? "Here" : i + 1}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[#b4aee0]">{chanceLine(hits, trial, 0.25)}</p>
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
      <p className="mb-3 text-sm text-[#b7b0a6]">
        Write what you get — color, shape, place — then open the target. No
        scoring. The computer did not pick until you pressed Seal.
      </p>
      {!scene && (
        <button className={btn} onClick={seal}>
          Seal a target
        </button>
      )}
      {scene && !open && (
        <>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-32 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] p-3"
            placeholder="Impressions…"
          />
          <button className={`${btn} mt-3`} onClick={() => setOpen(true)}>
            Open target
          </button>
        </>
      )}
      {open && (
        <div className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b4aee0]">
            Target
          </p>
          <p className="mt-2 text-lg">{scene}</p>
          {notes && (
            <p className="mt-4 text-sm text-[#b7b0a6]">You wrote: {notes}</p>
          )}
          <button className={`${ghost} mt-4`} onClick={seal}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
