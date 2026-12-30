"use client";

import { useEffect, useRef, useState } from "react";
import {
  clamp, goldBtn, OptionRow, optionsBox, readOptions, Result, Segments, StageTop, Stepper, writeOptions,
} from "@/components/studio/stage";
import { useAwake } from "./shared";

type Options = { at: number; surprise: boolean };
type Try = { target: number; took: number };
const KEY = "lum-patience-clock-v1";
const TARGETS = [5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 300];
const DEFAULTS: Options = { at: 3, surprise: false };

const span = (s: number) => (s < 60 ? `${s} seconds` : s === 90 ? "90 seconds" : s === 60 ? "1 minute" : `${s / 60} minutes`);
const off = (t: Try) => t.took - t.target;
const close = (t: Try) => Math.max(0, Math.round(100 - (Math.abs(off(t)) / t.target) * 100));

export default function ClockGame({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<Options>(DEFAULTS);
  const [target, setTarget] = useState(TARGETS[DEFAULTS.at]);
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [tries, setTries] = useState<Try[]>([]);
  const began = useRef(0);
  useAwake(phase === "run");

  useEffect(() => {
    const s = readOptions<Options>(KEY);
    const saved = {
      at: Number.isFinite(s.at) ? clamp(Math.round(Number(s.at)), 0, TARGETS.length - 1) : DEFAULTS.at,
      surprise: s.surprise ?? DEFAULTS.surprise,
    };
    setSettings(saved);
    setTarget(TARGETS[saved.at]);
  }, []);

  const change = (patch: Partial<Options>) => {
    const updated = { ...settings, ...patch };
    setSettings(updated);
    writeOptions(KEY, updated);
    setTarget(TARGETS[updated.at]);
    setPhase("idle");
  };

  const press = () => {
    if (phase !== "run") {
      if (settings.surprise) {
        const pool = TARGETS.slice(0, settings.at + 1).filter((t) => t !== target);
        setTarget(pool[Math.floor(Math.random() * pool.length)] ?? target);
      }
      began.current = performance.now();
      setPhase("run");
      return;
    }
    const last = { target, took: (performance.now() - began.current) / 1000 };
    setTries((t) => [last, ...t].slice(0, 6));
    onBest(close(last));
    setPhase("done");
  };

  const last = tries[0];
  const early = tries.filter((t) => off(t) < 0).length;

  return (
    <>
      <StageTop left={phase === "run" ? `Press at ${span(target)}` : phase === "done" ? `${close(last)}% close` : settings.surprise ? `Up to ${span(TARGETS[settings.at])}` : span(target)} />
      <div className="flex flex-1 flex-col items-center justify-center py-8">
        {phase === "run" ? (
          <>
            <span className="h-24 w-24 rounded-full border-4 border-gold" />
            <p className="mt-6 text-2xl font-bold">Press when {span(target)} {target === 60 ? "is" : "are"} up</p>
          </>
        ) : phase === "done" ? (
          <>
            <Result big={`${last.took.toFixed(1)} s`}>
              {Math.abs(off(last)) < 0.05
                ? "Right on it."
                : `${Math.abs(off(last)).toFixed(1)} seconds too ${off(last) < 0 ? "early" : "late"}. The target was ${span(last.target)}.`}
            </Result>
            {tries.length >= 3 && (
              <>
                <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Your last tries">
                  {tries.map((t, i) => (
                    <li key={i} className="rounded-lg bg-white/15 px-3 py-1.5 font-semibold tabular-nums">
                      {off(t) > 0 ? "+" : "−"}
                      {Math.abs(off(t)).toFixed(1)}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-white/85">
                  {early > tries.length / 2 ? "You mostly press early." : early < tries.length / 2 ? "You mostly press late." : "You are early about as often as late."}
                </p>
              </>
            )}
          </>
        ) : (
          <span className="text-5xl font-bold">Ready?</span>
        )}
      </div>
      <button className={`${goldBtn} w-full py-4`} onClick={press}>
        {phase === "run" ? "Now" : phase === "done" ? "Again" : "Start"}
      </button>
      <fieldset disabled={phase === "run"} className={optionsBox}>
        <legend className="sr-only">Options</legend>
        <Stepper
          label={settings.surprise ? "Longest time" : "Time to feel"}
          value={settings.at}
          text={TARGETS[settings.at] < 60 ? `${TARGETS[settings.at]} s` : TARGETS[settings.at] === 90 ? "90 s" : `${TARGETS[settings.at] / 60} min`}
          min={settings.surprise ? 1 : 0}
          max={TARGETS.length - 1}
          onStep={(at) => change({ at })}
        />
        <OptionRow label="Each round">
          <Segments
            label="Each round"
            options={[["same", "Same time"], ["surprise", "Surprise me"]]}
            value={settings.surprise ? "surprise" : "same"}
            onPick={(v) => change({ surprise: v === "surprise", at: Math.max(1, settings.at) })}
          />
        </OptionRow>
      </fieldset>
    </>
  );
}
