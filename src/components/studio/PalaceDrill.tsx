"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { pick } from "@/lib/memory/banks";
import { emptyPalace, isRight, loadPalace, savePalace, THINGS, type Palace } from "@/lib/loci/palace";
import {
  clamp, Countdown, goldBtn, OptionRow, optionsBox, readOptions, secs, Segments, seg, StageTop, Stepper, TimeSlider,
  useTimer, writeOptions,
} from "@/components/studio/stage";

type Stop = { name: string; thing: string };
type Options = { source: "app" | "own"; order: "walk" | "mixed"; count: number; climb: boolean; seconds: number };

const KEY = "lum-memory-palace-v1";
const DEFAULTS: Options = { source: "app", order: "walk", count: 6, climb: true, seconds: 5 };
const MIN = 3;
const MAX = 10;
const field = "min-w-0 rounded-[10px] bg-white px-3 py-2.5 text-ink outline-none focus:ring-3 focus:ring-gold";

function load(): Options {
  const s = readOptions<Options>(KEY);
  return {
    source: s.source === "own" ? "own" : "app",
    order: s.order === "mixed" ? "mixed" : "walk",
    count: clamp(Math.round(Number(s.count)) || DEFAULTS.count, MIN, MAX),
    climb: s.climb ?? DEFAULTS.climb,
    seconds: clamp(Number(s.seconds) || DEFAULTS.seconds, 1, 15),
  };
}

export default function PalaceDrill({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<Options>(DEFAULTS);
  const [count, setCount] = useState(DEFAULTS.count);
  const [palace, setPalace] = useState<Palace>(emptyPalace);
  const [phase, setPhase] = useState<"idle" | "study" | "recall" | "done">("idle");
  const [walk, setWalk] = useState<Stop[]>([]);
  const [typed, setTyped] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const { after } = useTimer();
  const form = useRef<HTMLFormElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = load();
    setSettings(saved);
    setCount(saved.count);
    setPalace(loadPalace());
  }, []);

  useEffect(() => {
    if (phase === "recall") form.current?.querySelector("input")?.focus({ preventScroll: true });
    if (phase === "done") next.current?.focus({ preventScroll: true });
  }, [phase]);

  const change = (patch: Partial<Options>) => {
    const updated = { ...settings, ...patch };
    setSettings(updated);
    writeOptions(KEY, updated);
  };

  const changePalace = (updated: Palace) => {
    setPalace(updated);
    savePalace(updated);
  };

  const own = settings.source === "own";
  const ownStops = palace.stops
    .slice(0, count)
    .map((s, i) => ({ name: s.name.trim() || `Stop ${i + 1}`, thing: (palace.images[i] || "").trim() }));
  const filled = ownStops.filter((s) => s.thing);
  const ready = !own || filled.length >= 2;

  const study = (stops: Stop[]) => {
    setWalk(stops);
    setTyped(stops.map(() => ""));
    setNote("");
    setPhase("study");
    after(settings.seconds * stops.length * 1000, () => recall(stops));
  };

  const recall = (stops: Stop[]) => {
    if (settings.order === "mixed") setWalk(pick(stops, stops.length));
    setPhase("recall");
  };

  const deal = () => {
    const things = pick(THINGS, count);
    study(own ? filled : ownStops.map((s, i) => ({ ...s, thing: things[i] })));
  };

  const marks = walk.map((s, i) => isRight(s.thing, typed[i] || ""));
  const right = marks.filter(Boolean).length;

  const check = () => {
    const total = walk.length;
    onBest(right);
    setPhase("done");
    if (own || !settings.climb) return;
    if (right === total && count < MAX) {
      setCount(count + 1);
      setNote(`Every one. Next walk: ${count + 1} stops.`);
    } else if (right < total / 2 && count > MIN) {
      setCount(count - 1);
      setNote(`Next walk: ${count - 1} stops.`);
    } else if (right < total) setNote(`Get all ${total} to add a stop.`);
  };

  if (phase === "study")
    return (
      <>
        <StageTop
          left="Put each thing at its stop"
          right={
            <button className={seg(false)} onClick={() => after(0, () => recall(walk))}>
              I’m ready
            </button>
          }
        />
        <Countdown ms={settings.seconds * walk.length * 1000} />
        <ol className="mt-5 grid flex-1 content-center gap-2 sm:grid-cols-2">
          {walk.map((s, i) => (
            <li key={i} className="flex items-baseline justify-between gap-3 rounded-[10px] bg-white px-4 py-3 text-ink">
              <span>
                {i + 1}. {s.name}
              </span>
              <span className="text-lg font-bold">{s.thing}</span>
            </li>
          ))}
        </ol>
      </>
    );

  if (phase === "recall")
    return (
      <>
        <StageTop left="What was at each stop?" right={`${walk.length} stops`} />
        <form
          ref={form}
          className="mt-5 flex flex-1 flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            // Enter moves to the next stop. On the last one it checks.
            const inputs = [...e.currentTarget.querySelectorAll("input")];
            const at = inputs.indexOf(document.activeElement as HTMLInputElement);
            if (at >= 0 && at < inputs.length - 1) inputs[at + 1].focus();
            else check();
          }}
        >
          <ol className="grid flex-1 content-center gap-2.5 sm:grid-cols-2">
            {walk.map((s, i) => (
              <li key={i}>
                <label className="block font-semibold">
                  {s.name}
                  <input
                    value={typed[i]}
                    onChange={(e) => setTyped(typed.map((x, j) => (j === i ? e.target.value : x)))}
                    autoComplete="off"
                    className={`mt-1 w-full font-normal ${field}`}
                  />
                </label>
              </li>
            ))}
          </ol>
          <button type="button" className={`mt-6 w-full py-4 ${goldBtn}`} onClick={check}>
            Check my answers
          </button>
        </form>
      </>
    );

  return (
    <>
      <StageTop left={phase === "done" ? `${right} of ${walk.length}` : own ? "Your own list" : `${count} stops next`} />
      <div className="flex flex-1 flex-col justify-center py-6">
        {phase === "done" ? (
          <div aria-live="polite">
            <p className="text-center font-display text-5xl font-semibold">
              {right} right, {walk.length - right} wrong
            </p>
            {note && <p className="mt-3 text-center text-white/85">{note}</p>}
            <ol className="mt-6 grid gap-2 sm:grid-cols-2">
              {walk.map((s, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-3 rounded-[10px] px-4 py-2.5 ${marks[i] ? "bg-[#1f7a4d]" : "bg-rust"}`}
                >
                  {marks[i] ? <Check className="h-5 w-5 shrink-0" aria-label="Right" /> : <X className="h-5 w-5 shrink-0" aria-label="Wrong" />}
                  <span className="min-w-0">
                    <span className="block font-bold">
                      {s.name}: {s.thing}
                    </span>
                    {!marks[i] && (
                      <span className="block break-words text-sm">
                        {typed[i]?.trim() ? `You typed ${typed[i].trim()}` : "Left blank"}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : own ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {ownStops.map((s, i) => (
              <label key={i} className="block font-semibold">
                {s.name}
                <input
                  value={palace.images[i] || ""}
                  onChange={(e) => changePalace({ ...palace, images: palace.images.map((x, j) => (j === i ? e.target.value : x)) })}
                  placeholder="What to remember"
                  autoComplete="off"
                  className={`mt-1 w-full font-normal ${field}`}
                />
              </label>
            ))}
          </div>
        ) : (
          <span className="text-center text-5xl font-bold">Ready?</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button ref={next} className={`min-w-40 flex-1 py-4 ${goldBtn}`} disabled={!ready} onClick={phase === "done" && own ? () => setPhase("idle") : deal}>
          {phase === "done" ? (own ? "Change the list" : "Next walk") : "Start"}
        </button>
        {phase === "done" && (
          <button
            className="min-w-40 flex-1 rounded-[10px] border border-white/40 px-6 py-3 font-bold hover:border-white"
            onClick={() => study(settings.order === "mixed" ? pick(walk, walk.length) : walk)}
          >
            Same list again
          </button>
        )}
      </div>

      <fieldset className={optionsBox}>
        <legend className="sr-only">Options</legend>
        <OptionRow label="Things to remember">
          <Segments
            label="Things to remember"
            options={[["app", "Surprise me"], ["own", "My own list"]]}
            value={settings.source}
            onPick={(source) => {
              change({ source });
              setPhase("idle");
            }}
          />
        </OptionRow>
        <Stepper
          label="How many"
          value={count}
          text={`${count} stops`}
          min={MIN}
          max={MAX}
          onStep={(n) => {
            setCount(n);
            change({ count: n });
            setPhase("idle");
          }}
        />
        {!own && (
          <OptionRow label="When you get them all">
            <Segments
              label="When you get them all"
              options={[["up", "Add a stop"], ["stay", "Stay at this number"]]}
              value={settings.climb ? "up" : "stay"}
              onPick={(v) => {
                change({ climb: v === "up", count });
                setPhase("idle");
              }}
            />
          </OptionRow>
        )}
        <OptionRow label="Ask me">
          <Segments
            label="Ask me"
            options={[["walk", "In walking order"], ["mixed", "Mixed up"]]}
            value={settings.order}
            onPick={(order) => change({ order })}
          />
        </OptionRow>
        <TimeSlider
          label="Time per stop"
          value={settings.seconds}
          text={`${secs(settings.seconds)}, ${secs(settings.seconds * count)} in all`}
          min={1}
          max={15}
          onChange={(seconds) => change({ seconds })}
        />
        <details className="rounded-xl bg-white/10 p-4">
          <summary className="cursor-pointer font-semibold">Change your route</summary>
          <p className="mt-2 text-white/85">Use a place you know by heart, with the stops in the order you would pass them.</p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {palace.stops.map((s, i) => (
              <input
                key={i}
                value={s.name}
                aria-label={`Stop ${i + 1}`}
                onChange={(e) =>
                  changePalace({ ...palace, stops: palace.stops.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)) })
                }
                className={field}
              />
            ))}
          </div>
        </details>
      </fieldset>
    </>
  );
}
