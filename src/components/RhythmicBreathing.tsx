"use client";

import { useEffect, useRef, useState } from "react";
import { audio } from "@/lib/audio";
import { useAppContext } from "@/lib/store";
import { formatClock } from "@/lib/utils";
import Stage from "./ui/Stage";
import { Chip, SettingSlider, Switch } from "./ui/controls";

type Phase = "inhale" | "topHold" | "exhale" | "bottomHold";
type LimitMode = "time" | "breaths";
type Timing = Record<Phase, number>;

const ORDER: Phase[] = ["inhale", "topHold", "exhale", "bottomHold"];
const WORDS: Record<Phase, string> = {
  inhale: "Breathe in",
  topHold: "Hold",
  exhale: "Breathe out",
  bottomHold: "Hold",
};
const TONES: Record<Phase, number> = {
  inhale: 659.25,
  topHold: 880,
  exhale: 440,
  bottomHold: 329.63,
};

const PRESETS: { name: string; use: string; timing: Timing }[] = [
  { name: "Calm", use: "A longer breath out slows your heart a little. Good any time you feel wound up.", timing: { inhale: 4, topHold: 0, exhale: 6, bottomHold: 0 } },
  { name: "Even", use: "Six breaths a minute, in and out the same length. The steadiest pattern for daily practice.", timing: { inhale: 5, topHold: 0, exhale: 5, bottomHold: 0 } },
  { name: "Box", use: "Four equal sides. The counting keeps your mind busy, which helps before something stressful.", timing: { inhale: 4, topHold: 4, exhale: 4, bottomHold: 4 } },
  { name: "Sleep", use: "The 4-7-8 pattern. Do four or five rounds in bed with the lights off.", timing: { inhale: 4, topHold: 7, exhale: 8, bottomHold: 0 } },
  { name: "Triangle", use: "Box breathing without the hold at the bottom. Easier if empty holds make you tense.", timing: { inhale: 4, topHold: 4, exhale: 4, bottomHold: 0 } },
  { name: "Voice", use: "A long, controlled breath out, the way singers and speakers train.", timing: { inhale: 4, topHold: 4, exhale: 8, bottomHold: 0 } },
];

const same = (a: Timing, b: Timing) => ORDER.every((p) => a[p] === b[p]);

export default function RhythmicBreathing() {
  const { addRhythmicSession, settings, updateSettings } = useAppContext();
  const [timing, setTiming] = useState<Timing>(PRESETS[0].timing);
  const [limitMode, setLimitMode] = useState<LimitMode>("time");
  const [minutes, setMinutes] = useState(5);
  const [breathGoal, setBreathGoal] = useState(30);

  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>("inhale");
  const [phaseLeft, setPhaseLeft] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [breaths, setBreaths] = useState(0);
  const [saved, setSaved] = useState("");

  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const live = useRef({ elapsed: 0, breaths: 0, timing: PRESETS[0].timing });
  const save = useRef(addRhythmicSession);
  save.current = addRhythmicSession;

  const finish = (completed: boolean) => {
    if (!timer.current) return;
    clearInterval(timer.current);
    timer.current = null;
    audio.stopBackgroundLayer();
    const { elapsed: t, breaths: b, timing: used } = live.current;
    const seconds = Math.round(t);
    setRunning(false);
    if (!completed && seconds < 8) return;
    save.current({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      durationSeconds: Math.max(1, seconds),
      breaths: b,
      inhale: used.inhale,
      topHold: used.topHold,
      exhale: used.exhale,
      bottomHold: used.bottomHold,
    });
    setSaved(`Saved: ${formatClock(seconds)}, ${b} breath${b === 1 ? "" : "s"}`);
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // Leaving the screen part way through still saves the session and stops the sound.
  useEffect(() => () => finishRef.current(false), []);

  const start = () => {
    audio.init();
    if (settings.backgroundSound) audio.startBackgroundLayer();
    setSaved("");
    setRunning(true);
    setElapsed(0);
    setBreaths(0);
    live.current = { elapsed: 0, breaths: 0, timing };

    const bells = settings.bells;
    const limit = limitMode === "time" ? minutes * 60 : Infinity;
    const target = limitMode === "breaths" ? breathGoal : Infinity;
    let at = 0;
    let left = timing.inhale;
    let last = performance.now();

    const enter = () => {
      setPhase(ORDER[at]);
      if (bells) audio.playDing(TONES[ORDER[at]]);
    };
    enter();
    setPhaseLeft(left);

    timer.current = setInterval(() => {
      const now = performance.now();
      const step = (now - last) / 1000;
      last = now;
      live.current.elapsed += step;
      setElapsed(live.current.elapsed);
      if (live.current.elapsed >= limit) {
        finishRef.current(true);
        return;
      }

      left -= step;
      let changed = false;
      while (left <= 0) {
        at = (at + 1) % ORDER.length;
        if (at === 0) {
          live.current.breaths += 1;
          setBreaths(live.current.breaths);
          if (live.current.breaths >= target) {
            finishRef.current(true);
            return;
          }
        }
        const length = timing[ORDER[at]];
        if (length > 0) {
          left += length;
          changed = true;
        }
      }
      if (changed) enter();
      setPhaseLeft(left);
    }, 100);
  };

  const preset = PRESETS.find((p) => same(p.timing, timing));
  const perMinute = 60 / ORDER.reduce((sum, p) => sum + timing[p], 0);
  const full = running && (phase === "inhale" || phase === "topHold");
  const clock =
    limitMode === "time"
      ? formatClock(Math.max(0, Math.ceil(running ? minutes * 60 - elapsed : minutes * 60)))
      : `${running ? breaths : 0} / ${breathGoal}`;
  const setPhaseTime = (p: Phase) => (v: number) => setTiming((t) => ({ ...t, [p]: v }));

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      <Stage>
        <div className="flex min-h-[560px] flex-col items-center justify-between gap-6 px-4 py-7">
          <div className="text-center">
            <p className="font-display text-4xl font-semibold tabular-nums">{clock}</p>
            <p className="mt-1 text-[#e8dfcd]">
              {limitMode === "breaths"
                ? "breaths"
                : running
                  ? `left, ${breaths} breath${breaths === 1 ? "" : "s"} so far`
                  : "minutes"}
            </p>
          </div>

          <div className="relative flex h-72 w-72 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-[#4a4235]" />
            <div
              className="absolute h-72 w-72 rounded-full bg-iris"
              style={{
                transform: `scale(${full ? 1 : 0.55})`,
                transition: running
                  ? `transform ${phase === "inhale" || phase === "exhale" ? timing[phase] : 0.2}s linear`
                  : "transform 0.4s ease-out",
              }}
            />
            <div className="relative text-center" aria-live="off">
              <p className="font-display text-2xl font-semibold">{running ? WORDS[phase] : "Ready"}</p>
              {running && <p className="text-3xl tabular-nums">{Math.max(1, Math.ceil(phaseLeft))}</p>}
            </div>
          </div>

          <div className="flex w-full max-w-xs flex-col items-center gap-3">
            <p className="min-h-6 text-center font-medium text-gold" role="status">
              {saved}
            </p>
            {running ? (
              <button
                onClick={() => finish(false)}
                className="w-full rounded-[10px] border-2 border-white px-6 py-3.5 text-lg font-semibold hover:bg-white hover:text-ink"
              >
                Stop and save
              </button>
            ) : (
              <button
                onClick={start}
                className="w-full rounded-[10px] bg-gold px-6 py-3.5 text-lg font-semibold text-ink hover:bg-[#ffcf70]"
              >
                Start
              </button>
            )}
          </div>
        </div>
      </Stage>

      <div className="space-y-6">
        <section>
          <h2 className="mb-3 text-xl">Pattern</h2>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <Chip
                key={p.name}
                active={same(p.timing, timing)}
                disabled={running}
                onClick={() => setTiming(p.timing)}
              >
                {p.name}
              </Chip>
            ))}
          </div>
          <p className="mt-3 text-body">
            {preset ? preset.use : "Your own timing."} {perMinute.toFixed(1)} breaths a minute.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-line bg-white p-5">
          <SettingSlider label="Breathe in (seconds)" value={timing.inhale} min={1} max={20} step={0.5} disabled={running} onChange={setPhaseTime("inhale")} />
          <SettingSlider label="Hold full" value={timing.topHold} min={0} max={20} step={0.5} disabled={running} onChange={setPhaseTime("topHold")} />
          <SettingSlider label="Breathe out" value={timing.exhale} min={1} max={20} step={0.5} disabled={running} onChange={setPhaseTime("exhale")} />
          <SettingSlider label="Hold empty" value={timing.bottomHold} min={0} max={20} step={0.5} disabled={running} onChange={setPhaseTime("bottomHold")} />
        </section>

        <section className="space-y-3 rounded-2xl border border-line bg-white p-5">
          <div className="flex gap-2">
            <Chip active={limitMode === "time"} disabled={running} onClick={() => setLimitMode("time")}>
              By time
            </Chip>
            <Chip active={limitMode === "breaths"} disabled={running} onClick={() => setLimitMode("breaths")}>
              By breaths
            </Chip>
          </div>
          {limitMode === "time" ? (
            <SettingSlider label="Minutes" value={minutes} min={1} max={60} step={1} disabled={running} onChange={setMinutes} />
          ) : (
            <SettingSlider label="Breaths" value={breathGoal} min={5} max={200} step={5} disabled={running} onChange={setBreathGoal} />
          )}
          <Switch label="Bell on each change" on={settings.bells} disabled={running} onToggle={() => updateSettings({ bells: !settings.bells })} />
          <Switch label="Low background tone" on={settings.backgroundSound} disabled={running} onToggle={() => updateSettings({ backgroundSound: !settings.backgroundSound })} />
        </section>
      </div>
    </div>
  );
}
