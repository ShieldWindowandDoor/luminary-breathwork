"use client";

import { useEffect, useRef, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const HOLDS = [
  { name: "Mountain", seconds: 30, cue: "Feet under hips. Soften the jaw. Stand as if the crown is lifted." },
  { name: "Forward fold", seconds: 40, cue: "Hinge at the hips. Knees soft. Let the head hang." },
  { name: "Down dog", seconds: 40, cue: "Hands root. Hips high. Pedal the heels if you need to." },
  { name: "Warrior II", seconds: 35, cue: "Front knee over ankle. Gaze over the front hand. Then the other side is next." },
  { name: "Warrior II, other side", seconds: 35, cue: "Same shape, other leg. Shoulders heavy." },
  { name: "Rest", seconds: 45, cue: "Lie down or sit. This is the pose." },
];

export default function YogaPage() {
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(HOLDS[0].seconds);
  const [on, setOn] = useState(false);
  const tick = useRef(0);

  useEffect(() => {
    if (!on) return;
    tick.current = window.setInterval(() => {
      setLeft((n) => {
        if (n > 1) return n - 1;
        setI((idx) => {
          const next = idx + 1;
          if (next >= HOLDS.length) {
            setOn(false);
            void grantXp(dailyPracticeSource("yoga"), 8);
            return idx;
          }
          setLeft(HOLDS[next].seconds);
          return next;
        });
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(tick.current);
  }, [on]);

  const pose = HOLDS[i];
  const done = i === HOLDS.length - 1 && !on && left === 0;

  return (
    <StudioShell title="Yoga" hero="/house/lum-aether-yoga.jpg">
      <p className="mb-4 max-w-xl text-[#b7b0a6]">
        A short house sequence. Holds, not a class. Stop if anything hurts.
      </p>
      <HowToPlay
        steps={[
          "Press Begin. Each shape has a timer.",
          "Read the cue, then look away from the screen.",
          "Skip a shape if it is not for you today. The last hold is rest.",
        ]}
      />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
        {i + 1} / {HOLDS.length}
      </p>
      <h2 className="mt-2 text-3xl font-medium">{done ? "Sequence complete" : pose.name}</h2>
      <p className="mt-2 max-w-lg text-[#b7b0a6]">{pose.cue}</p>
      <p className="mt-6 font-mono text-5xl tracking-widest">{on ? left : pose.seconds}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {!on && (
          <button
            onClick={() => {
              setI(0);
              setLeft(HOLDS[0].seconds);
              setOn(true);
            }}
            className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Begin
          </button>
        )}
        {on && (
          <>
            <button
              onClick={() => {
                if (i < HOLDS.length - 1) {
                  setI(i + 1);
                  setLeft(HOLDS[i + 1].seconds);
                } else {
                  setOn(false);
                  setLeft(0);
                  void grantXp(dailyPracticeSource("yoga"), 8);
                }
              }}
              className="rounded-full border border-[#524e48] px-5 py-2 text-sm"
            >
              Skip
            </button>
            <button
              onClick={() => setOn(false)}
              className="rounded-full border border-[#524e48] px-5 py-2 text-sm"
            >
              Pause
            </button>
          </>
        )}
      </div>
    </StudioShell>
  );
}
