"use client";

import { useEffect, useRef, useState } from "react";
import { audio } from "@/lib/audio";
import { useAppContext } from "@/lib/store";
import { formatClock } from "@/lib/utils";
import Stage from "./ui/Stage";
import { Chip, SettingSlider } from "./ui/controls";

type HoldPhase = "idle" | "resting" | "holding";
type Hold = { id: string; durationSeconds: number };

const SETS = [
  { n: 0, label: "No limit" },
  { n: 3, label: "3" },
  { n: 5, label: "5" },
  { n: 8, label: "8" },
  { n: 10, label: "10" },
];

export default function BreathHold() {
  const { addHoldRecord, holdRecords, addHoldSession, setSafetyModalOpen, holdGoal, settings } =
    useAppContext();

  const [phase, setPhase] = useState<HoldPhase>("idle");
  const [restMinutes, setRestMinutes] = useState(1);
  const [target, setTarget] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [holds, setHolds] = useState<Hold[]>([]);
  const [saved, setSaved] = useState("");

  const startedAt = useRef(0);
  const holdsRef = useRef<Hold[]>([]);
  const best = holdRecords.reduce((m, r) => Math.max(m, r.durationSeconds), 0);
  const setTotal = holds.reduce((t, h) => t + h.durationSeconds, 0);

  useEffect(() => {
    if (holdGoal > 0) setTarget(holdGoal);
  }, [holdGoal]);

  const begin = (next: "resting" | "holding") => {
    audio.init();
    startedAt.current = performance.now();
    setSeconds(next === "resting" ? restMinutes * 60 : 0);
    setPhase(next);
  };

  useEffect(() => {
    if (phase === "idle") return;
    let lastCue = -1;
    const id = setInterval(() => {
      const gone = (performance.now() - startedAt.current) / 1000;
      if (phase === "holding") {
        setSeconds(Math.floor(gone));
        return;
      }
      const left = Math.max(0, Math.ceil(restMinutes * 60 - gone));
      setSeconds(left);
      if (settings.bells && left > 0 && left <= 3 && left !== lastCue) {
        lastCue = left;
        audio.playDing(440);
      }
      if (left === 0) {
        if (settings.bells) audio.playDing(880);
        startedAt.current = performance.now();
        setPhase("holding");
      }
    }, 100);
    return () => clearInterval(id);
  }, [phase, restMinutes, settings.bells]);

  const keepHold = () => {
    const length = Math.floor((performance.now() - startedAt.current) / 1000);
    if (length <= 0) return;
    const id = `${Date.now()}-${length}`;
    addHoldRecord({ id, date: new Date().toISOString(), durationSeconds: length });
    holdsRef.current = [{ id, durationSeconds: length }, ...holdsRef.current];
    setHolds(holdsRef.current);
  };

  const endSet = () => {
    const list = holdsRef.current;
    const total = list.reduce((t, h) => t + h.durationSeconds, 0);
    if (total > 0) {
      addHoldSession({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        targetHolds: target > 0 ? target : list.length,
        totalDurationSeconds: total,
      });
      setSaved(
        `Saved ${list.length} hold${list.length === 1 ? "" : "s"}, ${formatClock(total)} in total`,
      );
    }
    holdsRef.current = [];
    setHolds([]);
    setPhase("idle");
  };

  const release = () => {
    keepHold();
    const done = target > 0 && holdsRef.current.length >= target;
    if (done || restMinutes === 0) endSet();
    else begin("resting");
  };

  const number = Math.min(holds.length + 1, target || Infinity);

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      <Stage>
        <div className="flex min-h-[560px] flex-col items-center justify-between gap-6 px-4 py-7">
          <p className="text-lg font-semibold">
            {phase === "idle"
              ? `Your best: ${best ? formatClock(best) : "no holds yet"}`
              : `Hold ${number}${target ? ` of ${target}` : ""}`}
          </p>

          <div
            className={`flex h-64 w-64 flex-col items-center justify-center rounded-full border-4 ${
              phase === "holding" ? "border-gold bg-iris" : "border-[#5b5142]"
            }`}
          >
            <p className="text-lg">
              {phase === "holding" ? "Holding" : phase === "resting" ? "Rest" : "Ready"}
            </p>
            <p className="font-display text-6xl font-semibold tabular-nums">{formatClock(seconds)}</p>
            {phase === "holding" && best > 0 && seconds > best && (
              <p className="mt-1 font-semibold text-gold">New best</p>
            )}
          </div>

          <div className="flex w-full max-w-xs flex-col gap-3">
            <p className="min-h-6 text-center font-medium text-gold" role="status">
              {phase === "idle" ? saved : ""}
            </p>
            {phase === "idle" && (
              <>
                <button
                  onClick={() => {
                    setSaved("");
                    begin("holding");
                  }}
                  className="rounded-[10px] bg-gold px-6 py-3.5 text-lg font-semibold text-ink hover:bg-[#ffcf70]"
                >
                  Start holding
                </button>
                {restMinutes > 0 && (
                  <button
                    onClick={() => {
                      setSaved("");
                      begin("resting");
                    }}
                    className="rounded-[10px] border-2 border-white px-6 py-3 font-semibold hover:bg-white hover:text-ink"
                  >
                    Rest first
                  </button>
                )}
              </>
            )}
            {phase === "resting" && (
              <button
                onClick={() => begin("holding")}
                className="rounded-[10px] bg-gold px-6 py-3.5 text-lg font-semibold text-ink hover:bg-[#ffcf70]"
              >
                Hold now
              </button>
            )}
            {phase === "holding" && (
              <button
                onClick={release}
                className="rounded-[10px] bg-gold px-6 py-3.5 text-lg font-semibold text-ink hover:bg-[#ffcf70]"
              >
                Breathe
              </button>
            )}
            {phase !== "idle" && (
              <button
                onClick={() => {
                  if (phase === "holding") keepHold();
                  endSet();
                }}
                className="rounded-[10px] border-2 border-white px-6 py-3 font-semibold hover:bg-white hover:text-ink"
              >
                Finish the set
              </button>
            )}
          </div>
        </div>
      </Stage>

      <div className="space-y-6">
        {holds.length > 0 && (
          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="flex justify-between text-xl">
              This set <span className="tabular-nums">{formatClock(setTotal)}</span>
            </h2>
            <ol className="mt-2">
              {holds.map((h, i) => (
                <li key={h.id} className="flex justify-between border-t border-line py-1.5">
                  <span>Hold {holds.length - i}</span>
                  <span className="tabular-nums">{formatClock(h.durationSeconds)}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section>
          <h2 className="mb-3 text-xl">Holds in the set</h2>
          <div className="flex flex-wrap gap-2">
            {SETS.map((s) => (
              <Chip key={s.n} active={target === s.n} disabled={phase !== "idle"} onClick={() => setTarget(s.n)}>
                {s.label}
              </Chip>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <SettingSlider
            label="Minutes of rest between holds"
            value={restMinutes}
            min={0}
            max={5}
            step={0.5}
            disabled={phase !== "idle"}
            onChange={setRestMinutes}
          />
        </section>

        <section className="rounded-2xl bg-iris-soft p-5 text-[#241f6b]">
          <h2 className="text-xl">Doing it well</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Sit or lie down, on dry land.</li>
            <li>Take one full, easy breath in. Several fast ones first will hide the urge to breathe and can make you faint.</li>
            <li>Keep your throat and jaw loose and hold with your ribs and belly.</li>
            <li>When your belly starts to jump, you are near your limit.</li>
          </ul>
          <button
            onClick={() => setSafetyModalOpen(true)}
            className="mt-3 font-semibold underline underline-offset-4"
          >
            Who should skip breath holds
          </button>
        </section>
      </div>
    </div>
  );
}
