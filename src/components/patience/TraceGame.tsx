"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  clamp, goldBtn, OptionRow, optionsBox, readOptions, Result, Segments, StageTop, Stepper, writeOptions,
} from "@/components/studio/stage";
import { quietBtn, useAwake } from "./shared";

type Options = { seconds: number; climb: boolean };
const KEY = "lum-patience-trace-v1";
const DEFAULTS: Options = { seconds: 30, climb: true };
const MIN = 15;
const MAX = 300;
const STEP = 15;
const MARKS = 5;
/** How far ahead of the dot, or off the line, a finger can get. In drawing units: the board is 600 wide. */
const LEAD = 58;
const OFF = 62;

const PATHS = [
  "M50 70 C 250 -10 330 170 520 70 S 590 260 400 220 S 90 170 70 290 S 230 420 330 330 S 520 300 550 390",
  "M60 380 C 30 200 150 40 240 130 S 210 340 320 350 S 410 60 480 90 S 600 260 480 380",
  "M300 220 C 300 160 390 160 390 230 S 230 330 200 220 S 330 60 450 130 S 520 380 300 390 S 50 300 60 60",
];

const label = (s: number) => (s < 60 ? `${s} seconds` : s % 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s / 60} min`);

export default function TraceGame({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<Options>(DEFAULTS);
  const [seconds, setSeconds] = useState(DEFAULTS.seconds);
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [shape, setShape] = useState(0);
  const [slips, setSlips] = useState(0);
  const [held, setHeld] = useState(false);
  const [note, setNote] = useState("");
  const [at, setAt] = useState({ x: 0, y: 0, share: 0 });
  const line = useRef<SVGPathElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const finger = useRef<{ x: number; y: number } | null>(null);
  const pos = useRef(0);
  const slipCount = useRef(0);
  const next = useRef<HTMLButtonElement>(null);
  useAwake(phase === "run");

  useEffect(() => {
    const s = readOptions<Options>(KEY);
    const saved = {
      seconds: clamp(Math.round((Number(s.seconds) || DEFAULTS.seconds) / STEP) * STEP, MIN, MAX),
      climb: s.climb ?? DEFAULTS.climb,
    };
    setSettings(saved);
    setSeconds(saved.seconds);
  }, []);

  const change = (patch: Partial<Options>) => {
    const updated = { ...settings, ...patch };
    setSettings(updated);
    writeOptions(KEY, updated);
  };

  const begin = () => {
    setShape((n) => (phase === "idle" ? n : (n + 1) % PATHS.length));
    pos.current = 0;
    slipCount.current = 0;
    finger.current = null;
    setSlips(0);
    setHeld(false);
    setNote("Hold the gold dot and follow the line with it.");
    setPhase("run");
  };

  const finish = () => {
    finger.current = null;
    setPhase("done");
    const clean = slipCount.current === 0;
    if (clean) onBest(seconds);
    if (clean && settings.climb && seconds < MAX) {
      setSeconds(seconds + STEP);
      change({ seconds: seconds + STEP });
      setNote(`No slips. The next line takes ${label(seconds + STEP)}.`);
    } else setNote(clean ? "No slips." : "Finish with no slips and it counts as a best.");
  };
  const end = useRef(finish);
  end.current = finish;

  useEffect(() => {
    const path = line.current;
    if (phase !== "run" || !path) return;
    const total = path.getTotalLength();
    const speed = total / seconds;
    let last = performance.now();
    let frame = 0;
    const place = () => {
      const p = path.getPointAtLength(pos.current);
      setAt({ x: p.x, y: p.y, share: pos.current / total });
      return p;
    };
    const slip = (why: string) => {
      const mark = total / MARKS;
      pos.current = Math.floor(pos.current / mark + 0.001) * mark;
      finger.current = null;
      slipCount.current++;
      setSlips(slipCount.current);
      setHeld(false);
      setNote(`${why} Back to the last mark. Take hold of the dot again.`);
      place();
    };
    const step = (now: number) => {
      const passed = Math.min(0.1, (now - last) / 1000);
      last = now;
      const f = finger.current;
      if (f) {
        // The spot on the line nearest the finger, looking a little behind the dot and further ahead of it.
        let near = pos.current;
        let gap = Infinity;
        for (let s = Math.max(0, pos.current - 40); s <= Math.min(total, pos.current + 130); s += 4) {
          const p = path.getPointAtLength(s);
          const d = Math.hypot(p.x - f.x, p.y - f.y);
          if (d < gap) {
            gap = d;
            near = s;
          }
        }
        if (gap > OFF) slip("Off the line.");
        else if (near - pos.current > LEAD) slip("Too fast.");
        else {
          pos.current = Math.min(total, pos.current + speed * passed, Math.max(near, pos.current));
          place();
          if (total - pos.current < 3) return end.current();
        }
      }
      frame = requestAnimationFrame(step);
    };
    place();
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // The line keeps the speed it started with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, shape]);

  useEffect(() => {
    if (phase === "done") next.current?.focus({ preventScroll: true });
  }, [phase]);

  const where = (e: PointerEvent) => {
    const m = svg.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const letGo = () => {
    finger.current = null;
    setHeld(false);
  };

  return (
    <>
      <StageTop
        left={phase === "run" ? `${Math.round(at.share * 100)}% of the way` : phase === "done" ? "Finished" : `A ${label(seconds)} line`}
        right={phase === "run" && `${slips} ${slips === 1 ? "slip" : "slips"}`}
      />
      <div className="flex flex-1 flex-col items-center justify-center py-5">
        {phase === "done" ? (
          <Result big={`${slips} ${slips === 1 ? "slip" : "slips"}`}>{note}</Result>
        ) : (
          <>
            <svg
              ref={svg}
              viewBox="0 0 600 440"
              className={`w-full max-w-xl select-none ${phase === "run" ? "touch-none" : "opacity-60"}`}
              role="img"
              aria-label="A winding line with a dot to move along it"
              onPointerDown={(e) => {
                const p = where(e);
                if (phase !== "run" || !p || Math.hypot(p.x - at.x, p.y - at.y) > OFF) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                finger.current = p;
                setHeld(true);
                setNote("");
              }}
              onPointerMove={(e) => {
                if (finger.current) finger.current = where(e);
              }}
              onPointerUp={letGo}
              onPointerCancel={letGo}
            >
              <path ref={line} d={PATHS[shape]} fill="none" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={14} strokeLinecap="round" />
              {phase === "run" && (
                <>
                  <path
                    d={PATHS[shape]}
                    pathLength={1}
                    strokeDasharray={`${at.share} 2`}
                    fill="none"
                    stroke="#f2b84b"
                    strokeWidth={14}
                  />
                  <circle cx={at.x} cy={at.y} r={held ? 40 : 30} fill="#f2b84b" fillOpacity={0.35} />
                  <circle cx={at.x} cy={at.y} r={20} fill="#f2b84b" />
                </>
              )}
            </svg>
            <p className="mt-2 min-h-14 text-center text-white/85" aria-live="polite">
              {phase === "run" ? note : ""}
            </p>
          </>
        )}
      </div>
      {phase === "run" ? (
        <button className={`${quietBtn} w-full`} onClick={() => setPhase("idle")}>
          Stop
        </button>
      ) : (
        <>
          <button ref={next} className={`${goldBtn} w-full py-4`} onClick={begin}>
            {phase === "done" ? "Next line" : "Start"}
          </button>
          <fieldset className={optionsBox}>
            <legend className="sr-only">Options</legend>
            <Stepper
              label="Time to finish the line"
              value={seconds / STEP}
              text={seconds < 60 ? `${seconds} s` : label(seconds)}
              min={MIN / STEP}
              max={MAX / STEP}
              onStep={(n) => {
                setSeconds(n * STEP);
                change({ seconds: n * STEP });
                setPhase("idle");
              }}
            />
            <OptionRow label="When you have no slips">
              <Segments
                label="When you have no slips"
                options={[["up", "Make it slower"], ["stay", "Stay at this speed"]]}
                value={settings.climb ? "up" : "stay"}
                onPick={(v) => change({ climb: v === "up" })}
              />
            </OptionRow>
          </fieldset>
        </>
      )}
    </>
  );
}
