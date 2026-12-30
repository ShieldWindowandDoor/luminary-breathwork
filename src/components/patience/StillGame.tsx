"use client";

import { useEffect, useRef, useState } from "react";
import { houseBell } from "@/lib/bell";
import {
  clamp, clock, goldBtn, OptionRow, optionsBox, readOptions, Result, Segments, StageTop, Stepper, writeOptions,
} from "@/components/studio/stage";
import { minutes, useAwake } from "./shared";

type Options = { mins: number; climb: boolean; showTime: boolean };
const KEY = "lum-patience-still-v1";
const DEFAULTS: Options = { mins: 1, climb: true, showTime: false };
const MAX = 60;

export default function StillGame({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<Options>(DEFAULTS);
  const [mins, setMins] = useState(DEFAULTS.mins);
  const [phase, setPhase] = useState<"idle" | "settle" | "run" | "done" | "broke">("idle");
  const [left, setLeft] = useState(0);
  const [note, setNote] = useState("");
  const done = useRef<() => void>(() => {});
  const next = useRef<HTMLButtonElement>(null);
  const live = phase === "settle" || phase === "run";
  useAwake(live);

  useEffect(() => {
    const s = readOptions<Options>(KEY);
    const saved = {
      mins: clamp(Math.round(Number(s.mins)) || DEFAULTS.mins, 1, MAX),
      climb: s.climb ?? DEFAULTS.climb,
      showTime: s.showTime ?? DEFAULTS.showTime,
    };
    setSettings(saved);
    setMins(saved.mins);
  }, []);

  const change = (patch: Partial<Options>) => {
    const updated = { ...settings, ...patch };
    setSettings(updated);
    writeOptions(KEY, updated);
  };

  done.current = () => {
    houseBell();
    onBest(mins);
    const up = settings.climb ? Math.min(MAX, mins + 1) : mins;
    setNote(up > mins ? `Next time: ${minutes(up)}.` : "");
    setPhase("done");
    if (up > mins) {
      setMins(up);
      change({ mins: up });
    }
  };

  // A few seconds to put the phone down before the round counts.
  useEffect(() => {
    if (phase !== "settle") return;
    setLeft(4);
    const t = window.setInterval(() => setLeft((n) => n - 1), 1000);
    const go = window.setTimeout(() => setPhase("run"), 4000);
    return () => {
      window.clearInterval(t);
      window.clearTimeout(go);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "run") return;
    const total = mins * 60_000;
    const began = performance.now();
    let from: { x: number; y: number } | null = null;
    setLeft(total);

    const broke = (why: string) => {
      setNote(`${why} after ${clock(performance.now() - began)} of ${clock(total)}.`);
      setPhase("broke");
    };
    const touch = () => broke("You touched the screen");
    const key = () => broke("You pressed a key");
    const wheel = () => broke("You scrolled");
    const move = (e: PointerEvent) => {
      // A bumped desk moves a mouse a little. A hand moves it further.
      from ??= { x: e.clientX, y: e.clientY };
      if (Math.hypot(e.clientX - from.x, e.clientY - from.y) > 30) broke("You moved the mouse");
    };
    const away = () => document.hidden && broke("You left the page");
    const tick = window.setInterval(() => {
      const rest = total - (performance.now() - began);
      if (rest <= 0) done.current();
      else setLeft(rest);
    }, 250);
    window.addEventListener("pointerdown", touch);
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("pointermove", move);
    document.addEventListener("visibilitychange", away);
    return () => {
      window.clearInterval(tick);
      window.removeEventListener("pointerdown", touch);
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", away);
    };
    // The round keeps the length it started with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    if (phase === "done") next.current?.focus({ preventScroll: true });
  }, [phase]);

  if (live)
    return (
      <div className="fixed inset-0 z-50 flex touch-none select-none flex-col items-center justify-center bg-ink px-6 text-center text-white">
        {phase === "settle" ? (
          <>
            <p className="font-display text-4xl font-semibold">Let go of the screen</p>
            <p className="mt-4 text-6xl font-bold tabular-nums text-gold">{Math.max(1, left)}</p>
          </>
        ) : (
          <>
            <span className="h-4 w-4 rounded-full bg-gold" />
            {settings.showTime && <p className="mt-8 text-2xl tabular-nums text-white/80">{clock(left)}</p>}
          </>
        )}
      </div>
    );

  return (
    <>
      <StageTop left={phase === "idle" ? minutes(mins) : phase === "done" ? "You did it" : "Stopped early"} />
      <div className="flex flex-1 items-center justify-center py-8">
        {phase === "done" ? (
          <Result big="Nothing at all">{`You left it alone the whole time. ${note}`}</Result>
        ) : phase === "broke" ? (
          <Result big="Nearly">{note}</Result>
        ) : (
          <span className="text-5xl font-bold">Ready?</span>
        )}
      </div>
      <button ref={next} className={`${goldBtn} w-full py-4`} onClick={() => setPhase("settle")}>
        {phase === "idle" ? "Start" : phase === "broke" ? "Try again" : `Do ${minutes(mins)}`}
      </button>
      <fieldset className={optionsBox}>
        <legend className="sr-only">Options</legend>
        <Stepper
          label="How long"
          value={mins}
          text={`${mins} min`}
          min={1}
          max={MAX}
          onStep={(n) => {
            setMins(n);
            change({ mins: n });
            setPhase("idle");
          }}
        />
        <OptionRow label="When you finish">
          <Segments
            label="When you finish"
            options={[["up", "Add a minute"], ["stay", "Stay at this time"]]}
            value={settings.climb ? "up" : "stay"}
            onPick={(v) => change({ climb: v === "up" })}
          />
        </OptionRow>
        <OptionRow label="Time left">
          <Segments
            label="Time left"
            options={[["hide", "Hide it (harder)"], ["show", "Show it"]]}
            value={settings.showTime ? "show" : "hide"}
            onPick={(v) => change({ showTime: v === "show" })}
          />
        </OptionRow>
      </fieldset>
    </>
  );
}
