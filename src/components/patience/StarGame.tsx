"use client";

import { useEffect, useRef, useState } from "react";
import { Circle, Heart, Moon, Square, Star, type LucideIcon } from "lucide-react";
import {
  clamp, goldBtn, OptionRow, optionsBox, readOptions, Result, Segments, StageTop, Stepper, useTimer, writeOptions,
} from "@/components/studio/stage";
import { minutes, quietBtn, useAwake } from "./shared";

type Options = { at: number; gap: "short" | "long" | "vlong" };
type Shape = { Icon: LucideIcon; color: string; star: boolean };
type Cue = { wait: number; shape: Shape };
const KEY = "lum-patience-star-v1";
const DEFAULTS: Options = { at: 0, gap: "long" };
const LENGTHS = [1, 2, 3, 5, 10];
const GAPS = { short: [800, 3000], long: [2000, 8000], vlong: [5000, 16000] };
const SHOWN = 1300;

const GOLD = "#f2b84b";
const TARGET: Shape = { Icon: Star, color: GOLD, star: true };
/** Each one shares its shape or its color with the gold star, or neither. */
const OTHERS: Shape[] = [
  { Icon: Star, color: "#ffffff", star: false },
  { Icon: Star, color: "#7fb2ff", star: false },
  { Icon: Moon, color: GOLD, star: false },
  { Icon: Circle, color: GOLD, star: false },
  { Icon: Square, color: GOLD, star: false },
  { Icon: Heart, color: "#ff8f6b", star: false },
  { Icon: Moon, color: "#7fb2ff", star: false },
];

function plan(mins: number, gap: Options["gap"]): Cue[] {
  const [low, high] = GAPS[gap];
  const waits: number[] = [];
  for (let t = 0; ; ) {
    const wait = low + Math.random() * (high - low);
    t += wait + SHOWN;
    if (t > mins * 60_000 && waits.length >= 4) break;
    waits.push(wait);
  }
  const stars = new Set<number>();
  const want = Math.max(2, Math.round(waits.length * 0.25));
  while (stars.size < want) stars.add(Math.floor(Math.random() * waits.length));
  return waits.map((wait, i) => ({
    wait,
    shape: stars.has(i) ? TARGET : OTHERS[Math.floor(Math.random() * OTHERS.length)],
  }));
}

export default function StarGame({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<Options>(DEFAULTS);
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [shape, setShape] = useState<Shape | null>(null);
  const [flash, setFlash] = useState<"" | "yes" | "no">("");
  const [score, setScore] = useState({ caught: 0, wrong: 0, stars: 0 });
  const answered = useRef(false);
  const tally = useRef({ caught: 0, wrong: 0, stars: 0 });
  const { after, clear } = useTimer();
  const mins = LENGTHS[settings.at];
  useAwake(phase === "run");

  useEffect(() => {
    const s = readOptions<Options>(KEY);
    setSettings({
      at: Number.isFinite(s.at) ? clamp(Math.round(Number(s.at)), 0, LENGTHS.length - 1) : DEFAULTS.at,
      gap: s.gap === "short" || s.gap === "vlong" ? s.gap : "long",
    });
  }, []);

  const change = (patch: Partial<Options>) => {
    const updated = { ...settings, ...patch };
    setSettings(updated);
    writeOptions(KEY, updated);
    setPhase("idle");
  };

  const percent = (t: typeof score) => Math.max(0, Math.round(((t.caught - t.wrong) / t.stars) * 100));

  const begin = () => {
    const cues = plan(mins, settings.gap);
    tally.current = { caught: 0, wrong: 0, stars: cues.filter((c) => c.shape.star).length };
    setScore(tally.current);
    setShape(null);
    setFlash("");
    setPhase("run");
    answered.current = false;
    const play = (i: number) => {
      setShape(null);
      setFlash("");
      answered.current = false;
      if (i >= cues.length) {
        setScore({ ...tally.current });
        onBest(percent(tally.current));
        setPhase("done");
        return;
      }
      after(cues[i].wait, () => {
        answered.current = false;
        setFlash("");
        setShape(cues[i].shape);
        after(SHOWN, () => play(i + 1));
      });
    };
    play(0);
  };

  const tap = () => {
    if (answered.current) return;
    answered.current = true;
    const hit = !!shape?.star;
    if (hit) tally.current.caught++;
    else tally.current.wrong++;
    setFlash(hit ? "yes" : "no");
  };

  const stop = () => {
    clear();
    setPhase("idle");
  };

  if (phase === "run")
    return (
      <>
        <StageTop
          left="Tap only the gold star"
          right={
            <button className="rounded-[8px] px-3.5 py-1.5 text-sm font-semibold text-white/80 hover:text-white" onClick={stop}>
              Stop
            </button>
          }
        />
        <button
          aria-label="Tap when you see the gold star"
          onPointerDown={tap}
          onKeyDown={(e) => {
            if (!e.repeat && (e.key === " " || e.key === "Enter")) tap();
          }}
          autoFocus
          className={`mt-4 flex min-h-80 flex-1 touch-manipulation select-none items-center justify-center rounded-2xl border-2 ${
            flash === "yes" ? "border-[#2f9e68] bg-[#2f9e68]/30" : flash === "no" ? "border-rust bg-rust/40" : "border-white/20 bg-white/5"
          }`}
        >
          {shape && <shape.Icon className="h-32 w-32" style={{ color: shape.color }} fill="currentColor" aria-hidden="true" />}
        </button>
      </>
    );

  return (
    <>
      <StageTop left={phase === "done" ? `${score.caught} of ${score.stars} stars` : minutes(mins)} />
      <div className="flex flex-1 flex-col items-center justify-center py-8">
        {phase === "done" ? (
          <Result big={`${percent(score)}%`}>
            {score.caught} caught, {score.stars - score.caught} missed, {score.wrong} wrong {score.wrong === 1 ? "tap" : "taps"}.
          </Result>
        ) : (
          <>
            <Star className="h-24 w-24 text-gold" fill="currentColor" aria-hidden="true" />
            <p className="mt-5 text-2xl font-bold">Tap this one, and nothing else</p>
          </>
        )}
      </div>
      <button className={phase === "done" ? `${quietBtn} w-full py-4` : `${goldBtn} w-full py-4`} onClick={begin}>
        {phase === "done" ? "Play again" : "Start"}
      </button>
      <fieldset className={optionsBox}>
        <legend className="sr-only">Options</legend>
        <Stepper
          label="How long"
          value={settings.at}
          text={`${mins} min`}
          min={0}
          max={LENGTHS.length - 1}
          onStep={(at) => change({ at })}
        />
        <OptionRow label="Wait between shapes">
          <Segments
            label="Wait between shapes"
            options={[["short", "Short"], ["long", "Long"], ["vlong", "Very long"]]}
            value={settings.gap}
            onPick={(gap) => change({ gap })}
          />
        </OptionRow>
      </fieldset>
    </>
  );
}
