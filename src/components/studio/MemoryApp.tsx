"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  digits,
  FACES,
  isWoman,
  nbackStream,
  NBACK_MATCHES,
  people,
  pick,
  type Person,
  type Who,
} from "@/lib/memory/banks";
import { drawWords, recalled, type WordKind } from "@/lib/memory/words";
import { loadMemoryBests, saveMemoryBest, type MemoryId } from "@/lib/memory/scores";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const goldBtn =
  "rounded-[10px] bg-gold px-7 py-3 font-bold text-ink hover:bg-[#ffcb68] disabled:cursor-default disabled:opacity-40";
const darkChoice =
  "rounded-[10px] border border-white/35 px-4 py-2.5 text-white hover:border-white";
const seg = (on: boolean) =>
  `rounded-[8px] px-3.5 py-1.5 text-sm font-semibold ${on ? "bg-white text-ink" : "text-white/80 hover:text-white"}`;

type Mode = Exclude<MemoryId, "pairs">;

type Drill = {
  id: Mode;
  name: string;
  best: (n: number) => string;
  how: string;
  tip: string;
  aim: string;
};

const DRILLS: Drill[] = [
  {
    id: "span",
    name: "Numbers",
    best: (n) => `${n} digits`,
    how: "Digits appear, then hide. Type them back and press Enter. Press Enter again for the next number.",
    tip: "Break them into twos or threes. 471936 is easier as 471 and 936.",
    aim: "Most adults reach about seven forward and five in reverse.",
  },
  {
    id: "names",
    name: "Names",
    best: (n) => `${n} names`,
    how: "Learn the faces and their names, then pick the right name for each one.",
    tip: "Turn the name into a picture and attach it to something you notice on the face.",
    aim: "Four or five right is a good start. Try men only or women only when mixed rounds get easy.",
  },
  {
    id: "words",
    name: "Word list",
    best: (n) => `${n} words`,
    how: "Read the words, then type every one you remember, in any order. Small spelling slips still count.",
    tip: "Link the words into one short, odd story, or place them around your home.",
    aim: "Six out of twelve is solid without a method. A story can get you to nine or more.",
  },
  {
    id: "nback",
    name: "Match",
    best: (n) => `${n} of ${NBACK_MATCHES}`,
    how: "Letters appear one at a time. Tap Match when the letter is the same as the one a set number of steps back.",
    tip: "Repeat the last few letters in your head as each new one appears.",
    aim: `There are ${NBACK_MATCHES} matches in a round. A wrong tap takes one off your score.`,
  },
  {
    id: "grid",
    name: "Grid",
    best: (n) => `${n} squares`,
    how: "Squares light up, then go dark. Tap the same ones. In Pairs, turn over two cards at a time and find every match.",
    tip: "See the lights as one shape, like a letter or an arrow.",
    aim: "The board grows from five squares to seven, then ten.",
  },
];

export default function MemoryApp() {
  const [mode, setMode] = useState<Mode>("span");
  const [bests, setBests] = useState<Record<MemoryId, number> | null>(null);

  useEffect(() => setBests(loadMemoryBests()), []);

  const mark = (id: MemoryId, score: number) => {
    setBests(saveMemoryBest(id, score));
    void grantXp(dailyPracticeSource("memory"), 8);
  };

  const drill = DRILLS.find((d) => d.id === mode) ?? DRILLS[0];

  return (
    <div>
      <div className="grid grid-cols-6 gap-2.5 sm:grid-cols-5 sm:gap-3" role="group" aria-label="Choose a drill">
        {DRILLS.map((d, i) => {
          const on = d.id === mode;
          const best = bests?.[d.id] ?? 0;
          return (
            <button
              key={d.id}
              onClick={() => setMode(d.id)}
              aria-pressed={on}
              className={`rounded-2xl border p-3.5 text-left sm:col-span-1 sm:p-4 ${i < 3 ? "col-span-2" : "col-span-3"} ${
                on
                  ? "border-iris bg-iris text-white"
                  : "border-line bg-white text-ink hover:border-iris"
              }`}
            >
              <span className="mb-3 hidden h-12 items-center gap-1.5 sm:flex" aria-hidden="true">
                <Mini id={d.id} on={on} />
              </span>
              <span className="block font-bold leading-tight">{d.name}</span>
              <span className={`mt-1 block text-sm ${on ? "text-white/85" : "text-soft"}`}>
                {best ? d.best(best) : "No score"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section
          key={mode}
          aria-label={drill.name}
          className="flex min-h-[440px] flex-col rounded-[20px] bg-ink p-5 text-white sm:p-8"
        >
          {mode === "span" && <SpanDrill onBest={(n) => mark("span", n)} />}
          {mode === "nback" && <NBackDrill onBest={(n) => mark("nback", n)} />}
          {mode === "names" && <NamesDrill onBest={(n) => mark("names", n)} />}
          {mode === "words" && <WordsDrill onBest={(n) => mark("words", n)} />}
          {mode === "grid" && (
            <GridDrill
              onBestLights={(n) => mark("grid", n)}
              onBestPairs={(n) => mark("pairs", n)}
            />
          )}
        </section>

        <aside className="flex flex-col gap-5 rounded-[20px] bg-sand p-6 text-body">
          <Info title="How it works">{drill.how}</Info>
          <Info title="What helps">{drill.tip}</Info>
          <Info title="What to aim for">{drill.aim}</Info>
          <a
            href="https://luminaries.love/memory/#methods"
            className="font-semibold text-iris underline underline-offset-4 lg:mt-auto"
          >
            Learn the four memory methods
          </a>
        </aside>
      </div>

      <p className="mt-5 text-soft">
        Your best scores are saved on this device. Post them to the scoreboard from{" "}
        <Link href="/you" className="font-semibold text-iris underline underline-offset-4">
          your page
        </Link>
        .
      </p>
    </div>
  );
}

function Info({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xl">{title}</h2>
      <p className="mt-1.5">{children}</p>
    </div>
  );
}

function Mini({ id, on }: { id: Mode; on: boolean }) {
  const chip = on ? "bg-white/20" : "bg-sand";
  if (id === "span")
    return <span className="text-2xl font-bold tracking-[0.12em]">7294</span>;
  if (id === "names")
    return (
      <>
        {["28", "22", "24"].map((f) => (
          <img key={f} src={`/memory/faces/${f}.jpg`} alt="" className="h-11 w-9 rounded-md object-cover" />
        ))}
      </>
    );
  if (id === "words")
    return (
      <span className="flex flex-wrap gap-1 text-xs font-semibold leading-tight">
        {["river", "coin", "lamp"].map((w) => (
          <span key={w} className={`rounded px-1.5 py-0.5 ${chip}`}>
            {w}
          </span>
        ))}
      </span>
    );
  if (id === "nback")
    return (
      <>
        {["K", "T", "K"].map((l, i) => (
          <span
            key={i}
            className={`flex h-11 w-8 items-center justify-center rounded-md font-bold ${i === 1 ? chip : "bg-rust text-white"}`}
          >
            {l}
          </span>
        ))}
      </>
    );
  return (
    <span className="grid grid-cols-4 gap-[3px]">
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          className={`h-3 w-3 rounded-[3px] ${[1, 6, 8, 11].includes(i) ? (on ? "bg-gold" : "bg-iris") : chip}`}
        />
      ))}
    </span>
  );
}

/** One pending timer per drill, cleared when the player leaves. */
function useTimer() {
  const id = useRef(0);
  const clear = useCallback(() => window.clearTimeout(id.current), []);
  const after = useCallback((ms: number, fn: () => void) => {
    window.clearTimeout(id.current);
    id.current = window.setTimeout(fn, ms);
  }, []);
  useEffect(() => clear, [clear]);
  return { after, clear };
}

function StageTop({ left, right }: { left: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex min-h-10 flex-wrap items-center justify-between gap-3 font-semibold text-gold">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

function Segments<T extends string | number>({
  options,
  value,
  onPick,
  disabled,
  label,
}: {
  options: [T, string][];
  value: T;
  onPick: (v: T) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex gap-1 rounded-[11px] bg-white/12 p-1">
      {options.map(([v, text]) => (
        <button
          key={v}
          disabled={disabled}
          aria-pressed={value === v}
          onClick={() => onPick(v)}
          className={`${seg(value === v)} disabled:opacity-50`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function Countdown({ ms }: { ms: number }) {
  return (
    <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/15">
      <div className="lum-countdown h-full rounded-full bg-gold" style={{ animationDuration: `${ms}ms` }} />
    </div>
  );
}

function Stepper({
  label,
  value,
  text,
  min,
  max,
  onStep,
}: {
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  onStep: (n: number) => void;
}) {
  const btn = "h-10 w-10 rounded-[8px] bg-white/15 text-xl font-bold hover:bg-white/25 disabled:opacity-40";
  return (
    <OptionRow label={label}>
      <span className="flex items-center gap-2">
        <button type="button" aria-label={`${label}: less`} className={btn} disabled={value <= min} onClick={() => onStep(value - 1)}>
          −
        </button>
        <span className="w-24 text-center font-bold tabular-nums">{text}</span>
        <button type="button" aria-label={`${label}: more`} className={btn} disabled={value >= max} onClick={() => onStep(value + 1)}>
          +
        </button>
      </span>
    </OptionRow>
  );
}

function OptionRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="font-semibold">{label}</span>
      {children}
    </div>
  );
}

function TimeSlider({
  label,
  value,
  text,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3 font-semibold">
        {label}
        <span className="tabular-nums">{text}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 h-8 w-full cursor-pointer accent-gold"
      />
    </label>
  );
}

const optionsBox = "mt-6 space-y-4 border-t border-white/20 pt-5 disabled:opacity-50";

function readOptions<T>(key: string): Partial<T> {
  try {
    return (JSON.parse(localStorage.getItem(key) || "{}") ?? {}) as Partial<T>;
  } catch {
    return {};
  }
}

function writeOptions(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing: the choice lasts until the page closes.
  }
}

type SpanOptions = { start: number; climb: boolean; seconds: number; extra: number };
const SPAN_KEY = "lum-memory-numbers-v1";
const SPAN_DEFAULTS: SpanOptions = { start: 4, climb: true, seconds: 2.5, extra: 0.5 };
const SPAN_MIN = 3;
const SPAN_MAX = 20;
const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

function loadSpanOptions(): SpanOptions {
  const s = readOptions<SpanOptions>(SPAN_KEY);
  return {
    start: clamp(Math.round(Number(s.start)) || SPAN_DEFAULTS.start, SPAN_MIN, SPAN_MAX),
    climb: s.climb ?? SPAN_DEFAULTS.climb,
    seconds: clamp(Number(s.seconds) || SPAN_DEFAULTS.seconds, 0.5, 20),
    extra: [0, 0.5, 1, 2].includes(Number(s.extra)) ? Number(s.extra) : SPAN_DEFAULTS.extra,
  };
}

/** The time you set is for four digits. Each digit after that can add a little more. */
const spanSeconds = (o: SpanOptions, len: number) => o.seconds + Math.max(0, len - 4) * o.extra;
const secs = (n: number) => `${Number(n.toFixed(1))} s`;

function SpanDrill({ onBest }: { onBest: (n: number) => void }) {
  const [opts, setOpts] = useState<SpanOptions>(SPAN_DEFAULTS);
  const [len, setLen] = useState(SPAN_DEFAULTS.start);
  const [back, setBack] = useState(false);
  const [secret, setSecret] = useState("");
  const [phase, setPhase] = useState<"idle" | "show" | "type" | "result">("idle");
  const [guess, setGuess] = useState("");
  const [note, setNote] = useState("");
  const [misses, setMisses] = useState(0);
  const [tally, setTally] = useState({ right: 0, tries: 0 });
  const { after } = useTimer();
  const input = useRef<HTMLInputElement>(null);
  const busy = phase === "show" || phase === "type";

  useEffect(() => {
    const saved = loadSpanOptions();
    setOpts(saved);
    setLen(saved.start);
  }, []);

  useEffect(() => {
    if (phase === "type") input.current?.focus({ preventScroll: true });
  }, [phase]);

  const change = (patch: Partial<SpanOptions>) => {
    const next = { ...opts, ...patch };
    setOpts(next);
    writeOptions(SPAN_KEY, next);
  };

  const startAgain = () => {
    setMisses(0);
    setTally({ right: 0, tries: 0 });
    setPhase("idle");
    setNote("");
    setGuess("");
  };

  const setLength = (n: number) => {
    const next = clamp(n, SPAN_MIN, SPAN_MAX);
    setLen(next);
    change({ start: next });
    startAgain();
  };

  const deal = () => {
    setSecret(digits(len));
    setGuess("");
    setNote("");
    setPhase("show");
    after(spanSeconds(opts, len) * 1000, () => setPhase("type"));
  };

  const check = () => {
    const got = guess.replace(/\D/g, "");
    if (phase !== "type" || !got) return;
    const want = back ? [...secret].reverse().join("") : secret;
    const right = got === want;
    setPhase("result");
    setTally((s) => ({ right: s.right + (right ? 1 : 0), tries: s.tries + 1 }));
    if (right) onBest(len);

    if (!opts.climb) {
      setNote(right ? "Correct." : `You typed ${got}.`);
      return;
    }
    if (right) {
      const next = Math.min(SPAN_MAX, len + 1);
      setLen(next);
      setMisses(0);
      setNote(`Correct. Next up: ${next} digits.`);
    } else if (misses >= 1 && len > SPAN_MIN) {
      setLen(len - 1);
      setMisses(0);
      setNote(`You typed ${got}. Let’s go back to ${len - 1} digits.`);
    } else {
      setMisses(misses + 1);
      setNote(`You typed ${got}. Try ${len} digits again.`);
    }
  };

  return (
    <>
      <StageTop
        left={
          <>
            {busy ? `${secret.length} digits` : `${len} digits next`}
            {tally.tries > 0 && (
              <span className="ml-3 font-medium text-white/85">
                {tally.right} of {tally.tries} right
              </span>
            )}
          </>
        }
        right={
          <Segments
            label="Order"
            options={[["f", "Forward"], ["b", "Reverse"]]}
            value={back ? "b" : "f"}
            disabled={busy}
            onPick={(v) => {
              setBack(v === "b");
              setLen(opts.start);
              startAgain();
            }}
          />
        }
      />
      <div
        aria-live="polite"
        className={`flex flex-1 items-center justify-center break-all py-8 text-center font-bold tabular-nums tracking-[0.14em] ${
          len > 12 ? "text-4xl sm:text-5xl" : "text-5xl sm:text-6xl"
        }`}
      >
        {phase === "idle" ? "Ready?" : phase === "type" ? "•".repeat(secret.length) : secret}
      </div>
      <p className="mb-4 min-h-7 text-center text-white/85">
        {phase === "type" ? (back ? "Type them in reverse, last digit first." : "Type what you saw.") : note}
      </p>
      <form
        className="flex gap-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          if (phase === "type") check();
          else if (phase !== "show") deal();
        }}
      >
        {/* Read-only between turns, not disabled, so Enter keeps working for the next number. */}
        <input
          ref={input}
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.repeat) e.preventDefault();
          }}
          readOnly={phase !== "type"}
          aria-label="Type the digits"
          autoComplete="off"
          inputMode="numeric"
          className={`min-w-0 flex-1 rounded-[10px] px-4 py-3 text-xl tracking-[0.08em] outline-none focus:ring-3 focus:ring-gold ${
            phase === "type" ? "bg-white text-ink" : "bg-white/15 text-white/70"
          }`}
        />
        <button className={goldBtn} disabled={phase === "show"}>
          {phase === "type" ? "Check" : phase === "result" ? "Next" : "Start"}
        </button>
      </form>

      <fieldset disabled={busy} className={optionsBox}>
        <legend className="sr-only">Options</legend>
        <Stepper label="Number length" value={len} text={`${len} digits`} min={SPAN_MIN} max={SPAN_MAX} onStep={setLength} />
        <OptionRow label="When you get it right">
          <Segments
            label="When you get it right"
            options={[["up", "Add a digit"], ["stay", "Stay at this length"]]}
            value={opts.climb ? "up" : "stay"}
            onPick={(v) => {
              change({ climb: v === "up", start: len });
              startAgain();
            }}
          />
        </OptionRow>
        <TimeSlider
          label={opts.extra > 0 ? "Time to memorize 4 digits" : "Time to memorize"}
          value={opts.seconds}
          text={secs(opts.seconds)}
          min={0.5}
          max={20}
          onChange={(seconds) => change({ seconds })}
        />
        <OptionRow label="Extra time per added digit">
          <Segments
            label="Extra time per added digit"
            options={[[0, "None"], [0.5, "½ s"], [1, "1 s"], [2, "2 s"]]}
            value={opts.extra}
            onPick={(v) => change({ extra: v })}
          />
        </OptionRow>
        <p className="text-white/85">
          {opts.extra > 0
            ? `You get ${[4, 7, 10].map((n) => `${secs(spanSeconds(opts, n))} for ${n} digits`).join(", ")}.`
            : "Every number stays up for the same time."}
        </p>
      </fieldset>
    </>
  );
}

function NBackDrill({ onBest }: { onBest: (n: number) => void }) {
  const [n, setN] = useState(1);
  const [stream, setStream] = useState<string[]>([]);
  const [i, setI] = useState(-1);
  const [hits, setHits] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [flash, setFlash] = useState<"" | "yes" | "no">("");
  const answered = useRef(false);

  const running = i >= 0 && i < stream.length;
  const over = stream.length > 0 && i >= stream.length;
  const score = Math.max(0, hits - wrong);

  useEffect(() => {
    if (i < 0) return;
    if (i >= stream.length) {
      if (stream.length) onBest(score);
      return;
    }
    answered.current = false;
    setFlash("");
    const t = window.setTimeout(() => setI((x) => x + 1), 1900);
    return () => window.clearTimeout(t);
    // score is read once, when the round ends
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, stream]);

  const start = () => {
    setStream(nbackStream(n));
    setI(0);
    setHits(0);
    setWrong(0);
  };

  const match = () => {
    if (!running || answered.current) return;
    answered.current = true;
    if (i >= n && stream[i] === stream[i - n]) {
      setHits((h) => h + 1);
      setFlash("yes");
    } else {
      setWrong((w) => w + 1);
      setFlash("no");
    }
  };

  return (
    <>
      <StageTop
        left={running ? `Letter ${i + 1} of ${stream.length}` : `Match the letter ${n} back`}
        right={
          <Segments
            label="Steps back"
            options={[[1, "1 back"], [2, "2 back"], [3, "3 back"]]}
            value={n}
            disabled={running}
            onPick={(v) => {
              setN(v);
              setStream([]);
              setI(-1);
            }}
          />
        }
      />
      <div className="flex flex-1 items-center justify-center py-8">
        {running ? (
          <span
            key={i}
            className={`lum-letter flex h-40 w-36 items-center justify-center rounded-2xl text-7xl font-bold ${
              flash === "yes" ? "bg-[#2f9e68] text-white" : flash === "no" ? "bg-rust text-white" : "bg-white text-ink"
            }`}
          >
            {stream[i]}
          </span>
        ) : over ? (
          <Result big={`${score} of ${NBACK_MATCHES}`}>
            {hits} found, {NBACK_MATCHES - hits} missed, {wrong} wrong {wrong === 1 ? "tap" : "taps"}.
          </Result>
        ) : (
          <span className="text-5xl font-bold">Ready?</span>
        )}
      </div>
      <button className={`${goldBtn} w-full py-4`} onClick={running ? match : start}>
        {running ? "Match" : over ? "Play again" : "Start"}
      </button>
    </>
  );
}

function Result({ big, children }: { big: string; children?: ReactNode }) {
  return (
    <div className="text-center" aria-live="polite">
      <p className="font-display text-6xl font-semibold">{big}</p>
      {children && <p className="mx-auto mt-4 max-w-md text-white/85">{children}</p>}
    </div>
  );
}

type NameOptions = { who: Who; count: number; climb: boolean; seconds: number };
const NAMES_KEY = "lum-memory-names-v1";
const NAMES_DEFAULTS: NameOptions = { who: "both", count: 6, climb: true, seconds: 2.5 };
const NAMES_MIN = 3;
const NAMES_MAX = 16;

function loadNameOptions(): NameOptions {
  const s = readOptions<NameOptions>(NAMES_KEY);
  return {
    who: s.who === "men" || s.who === "women" ? s.who : "both",
    count: clamp(Math.round(Number(s.count)) || NAMES_DEFAULTS.count, NAMES_MIN, NAMES_MAX),
    climb: s.climb ?? NAMES_DEFAULTS.climb,
    seconds: clamp(Number(s.seconds) || NAMES_DEFAULTS.seconds, 0.5, 10),
  };
}

const fullName = (p: Person) => `${p.first} ${p.last}`;

/** Three wrong names. At least one fits the photo, so the answer never stands out on its own. */
function wrongNames(list: Person[], who: Person): Person[] {
  const rest = list.filter((p) => p.id !== who.id);
  const fits = pick(rest.filter((p) => isWoman(p) === isWoman(who)), 1);
  return [...fits, ...pick(rest.filter((p) => !fits.includes(p)), 3 - fits.length)];
}

function NamesDrill({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<NameOptions>(NAMES_DEFAULTS);
  const [count, setCount] = useState(NAMES_DEFAULTS.count);
  const [queue, setQueue] = useState<Person[]>([]);
  const [phase, setPhase] = useState<"idle" | "study" | "quiz" | "done">("idle");
  const [q, setQ] = useState(0);
  const [opts, setOpts] = useState<string[]>([]);
  const [right, setRight] = useState(0);
  const [chosen, setChosen] = useState("");
  const [note, setNote] = useState("");
  const { after } = useTimer();
  const startQuiz = useRef<() => void>(() => {});
  const next = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (phase === "done") next.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    const saved = loadNameOptions();
    setSettings(saved);
    setCount(saved.count);
  }, []);

  const change = (patch: Partial<NameOptions>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    writeOptions(NAMES_KEY, next);
  };

  const ask = (list: Person[], qi: number) => {
    setOpts(pick([list[qi], ...wrongNames(list, list[qi])].map(fullName), 4));
    setChosen("");
    setQ(qi);
    setPhase("quiz");
  };

  const begin = () => {
    const cast = people(count, settings.who);
    const order = pick(cast, cast.length);
    setQueue(cast);
    setRight(0);
    setPhase("study");
    const quiz = () => {
      setQueue(order);
      ask(order, 0);
    };
    startQuiz.current = quiz;
    after(settings.seconds * count * 1000, quiz);
  };

  const finish = (score: number) => {
    const total = queue.length;
    onBest(score);
    setPhase("done");
    if (!settings.climb) {
      setNote(score === total ? "Every one." : "Try a sillier picture for each name next time.");
    } else if (score === total) {
      const next = Math.min(NAMES_MAX, total + 1);
      setCount(next);
      setNote(`Every one. Next round: ${next} faces.`);
    } else if (score < total / 2 && total > NAMES_MIN) {
      setCount(total - 1);
      setNote(`Next round: ${total - 1} faces.`);
    } else {
      setNote(`Get all ${total} right to add another face.`);
    }
  };

  const answer = (name: string) => {
    if (chosen) return;
    const score = right + (name === fullName(queue[q]) ? 1 : 0);
    setChosen(name);
    setRight(score);
    after(1100, () => {
      if (q + 1 >= queue.length) finish(score);
      else ask(queue, q + 1);
    });
  };

  if (phase === "study")
    return (
      <>
        <StageTop
          left={`Learn these ${queue.length}`}
          right={
            <button className={seg(false)} onClick={() => after(0, startQuiz.current)}>
              I’m ready
            </button>
          }
        />
        <Countdown ms={settings.seconds * queue.length * 1000} />
        <div className={`mt-5 grid flex-1 grid-cols-3 content-center gap-3 sm:gap-4 ${queue.length > 6 ? "sm:grid-cols-4" : ""}`}>
          {queue.map((p) => (
            <figure key={p.id} className="text-center">
              <img src={p.photo} alt="" className="mx-auto aspect-square w-full max-w-36 rounded-xl object-cover object-[50%_20%]" />
              <figcaption className="mt-2 text-sm font-semibold leading-tight sm:text-base">{fullName(p)}</figcaption>
            </figure>
          ))}
        </div>
      </>
    );

  if (phase === "quiz" && queue[q]) {
    const correct = fullName(queue[q]);
    return (
      <>
        <StageTop left="Who is this?" right={`${q + 1} of ${queue.length}`} />
        <div className="flex flex-1 items-center justify-center py-6">
          <img src={queue[q].photo} alt="Person to name" className="h-52 w-44 rounded-2xl object-cover" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {opts.map((name) => (
            <button
              key={name}
              onClick={() => answer(name)}
              className={
                chosen && name === correct
                  ? "rounded-[10px] border border-[#2f9e68] bg-[#2f9e68] px-4 py-2.5 text-white"
                  : chosen === name
                    ? "rounded-[10px] border border-rust bg-rust px-4 py-2.5 text-white"
                    : darkChoice
              }
            >
              {name}
            </button>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <StageTop left={`${count} faces next`} />
      <div className="flex flex-1 items-center justify-center py-8">
        {phase === "done" ? (
          <Result big={`${right} of ${queue.length}`}>{note}</Result>
        ) : (
          <span className="text-5xl font-bold">Ready?</span>
        )}
      </div>
      <button ref={next} className={`${goldBtn} w-full py-4`} onClick={begin}>
        {phase === "done" ? "Next round" : "Start"}
      </button>

      <fieldset className={optionsBox}>
        <legend className="sr-only">Options</legend>
        <OptionRow label="Faces">
          <Segments
            label="Faces"
            options={[["both", "Both"], ["women", "Women"], ["men", "Men"]]}
            value={settings.who}
            onPick={(who) => change({ who })}
          />
        </OptionRow>
        <p className="text-white/85">
          Women only or men only is harder, because every name could fit every face.
        </p>
        <Stepper
          label="How many"
          value={count}
          text={`${count} faces`}
          min={NAMES_MIN}
          max={NAMES_MAX}
          onStep={(n) => {
            setCount(n);
            change({ count: n });
            setPhase("idle");
          }}
        />
        <OptionRow label="When you get them all">
          <Segments
            label="When you get them all"
            options={[["up", "Add a face"], ["stay", "Stay at this number"]]}
            value={settings.climb ? "up" : "stay"}
            onPick={(v) => {
              change({ climb: v === "up", count });
              setPhase("idle");
            }}
          />
        </OptionRow>
        <TimeSlider
          label="Time per face"
          value={settings.seconds}
          text={`${secs(settings.seconds)}, ${secs(settings.seconds * count)} in all`}
          min={0.5}
          max={10}
          onChange={(seconds) => change({ seconds })}
        />
      </fieldset>
    </>
  );
}

type WordOptions = { kind: WordKind; count: number; climb: boolean; seconds: number };
const WORDS_KEY = "lum-memory-words-v1";
const WORDS_DEFAULTS: WordOptions = { kind: "mixed", count: 12, climb: true, seconds: 1 };
const WORDS_MIN = 4;
const WORDS_MAX = 30;
/** Eight in ten moves you up. */
const wordsToPass = (n: number) => Math.ceil(n * 0.8);

function loadWordOptions(): WordOptions {
  const s = readOptions<WordOptions>(WORDS_KEY);
  return {
    kind: s.kind === "short" || s.kind === "long" ? s.kind : "mixed",
    count: clamp(Math.round(Number(s.count)) || WORDS_DEFAULTS.count, WORDS_MIN, WORDS_MAX),
    climb: s.climb ?? WORDS_DEFAULTS.climb,
    seconds: clamp(Number(s.seconds) || WORDS_DEFAULTS.seconds, 0.5, 6),
  };
}

function WordsDrill({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<WordOptions>(WORDS_DEFAULTS);
  const [count, setCount] = useState(WORDS_DEFAULTS.count);
  const [list, setList] = useState<string[]>([]);
  const [phase, setPhase] = useState<"idle" | "show" | "type" | "done">("idle");
  const [recall, setRecall] = useState("");
  const [got, setGot] = useState<Set<string>>(new Set());
  const [note, setNote] = useState("");
  const { after } = useTimer();
  const box = useRef<HTMLTextAreaElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = loadWordOptions();
    setSettings(saved);
    setCount(saved.count);
  }, []);

  useEffect(() => {
    if (phase === "type") box.current?.focus({ preventScroll: true });
    if (phase === "done") next.current?.focus({ preventScroll: true });
  }, [phase]);

  const change = (patch: Partial<WordOptions>) => {
    const updated = { ...settings, ...patch };
    setSettings(updated);
    writeOptions(WORDS_KEY, updated);
  };

  const deal = () => {
    setList(drawWords(settings.kind, count));
    setRecall("");
    setPhase("show");
    after(settings.seconds * count * 1000, () => setPhase("type"));
  };

  const check = () => {
    const found = recalled(list, recall);
    const total = list.length;
    setGot(found);
    onBest(found.size);
    setPhase("done");
    if (!settings.climb) {
      setNote("");
    } else if (found.size >= wordsToPass(total)) {
      const up = Math.min(WORDS_MAX, total + 1);
      setCount(up);
      setNote(`Well done. Next round: ${up} words.`);
    } else if (found.size < total / 3 && total > WORDS_MIN) {
      setCount(total - 1);
      setNote(`Next round: ${total - 1} words.`);
    } else {
      setNote(`Get ${wordsToPass(total)} to add another word.`);
    }
  };

  const crowded = list.length > 15;

  return (
    <>
      <StageTop
        left={
          phase === "show"
            ? "Read them all"
            : phase === "type"
              ? "What do you remember?"
              : phase === "done"
                ? `${got.size} of ${list.length}`
                : `${count} words next`
        }
      />
      {phase === "show" && <Countdown ms={settings.seconds * list.length * 1000} />}
      <div className="flex flex-1 flex-col justify-center py-6">
        {phase === "idle" && <span className="text-center text-5xl font-bold">Ready?</span>}
        {(phase === "show" || phase === "done") && (
          <ul className={`grid grid-cols-2 gap-2 sm:grid-cols-3 ${crowded ? "" : "sm:gap-2.5"}`}>
            {list.map((w) => (
              <li
                key={w}
                className={`rounded-[10px] px-2 text-center font-semibold ${crowded ? "py-1.5 text-base" : "py-3 text-lg"} ${
                  phase === "show" ? "bg-white text-ink" : got.has(w) ? "bg-[#1f7a4d] text-white" : "bg-white/12 text-white/80"
                }`}
              >
                {w}
              </li>
            ))}
          </ul>
        )}
        {phase === "type" && (
          <>
            <textarea
              ref={box}
              value={recall}
              onChange={(e) => setRecall(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.repeat && recall.trim() && /\n\s*$/.test(recall)) {
                  e.preventDefault();
                  check();
                }
              }}
              aria-label="Words you remember"
              className="min-h-48 w-full rounded-xl bg-white p-4 text-lg text-ink outline-none focus:ring-3 focus:ring-gold"
            />
            <p className="mt-2 text-white/85">Put a space or Enter between words. Press Enter twice to check.</p>
          </>
        )}
        {phase === "done" && note && <p className="mt-5 text-center text-white/85" role="status">{note}</p>}
      </div>
      {phase !== "show" && (
        <button
          ref={next}
          className={`${goldBtn} w-full py-4`}
          disabled={phase === "type" && !recall.trim()}
          onClick={phase === "type" ? check : deal}
        >
          {phase === "type" ? "Check" : phase === "done" ? "Next round" : "Start"}
        </button>
      )}

      {(phase === "idle" || phase === "done") && (
        <fieldset className={optionsBox}>
          <legend className="sr-only">Options</legend>
          <OptionRow label="Words">
            <Segments
              label="Words"
              options={[["short", "Short"], ["mixed", "Mixed"], ["long", "Long"]]}
              value={settings.kind}
              onPick={(kind) => change({ kind })}
            />
          </OptionRow>
          <p className="text-white/85">
            {settings.kind === "short"
              ? "One syllable each, like boat and lamp."
              : settings.kind === "long"
                ? "Three syllables or more, like harmonica and hypothesis."
                : "Some short, some long."}
          </p>
          <Stepper
            label="How many"
            value={count}
            text={`${count} words`}
            min={WORDS_MIN}
            max={WORDS_MAX}
            onStep={(n) => {
              setCount(n);
              change({ count: n });
              setPhase("idle");
            }}
          />
          <OptionRow label={`When you get ${wordsToPass(count)} or more`}>
            <Segments
              label="When you do well"
              options={[["up", "Add a word"], ["stay", "Stay at this number"]]}
              value={settings.climb ? "up" : "stay"}
              onPick={(v) => {
                change({ climb: v === "up", count });
                setPhase("idle");
              }}
            />
          </OptionRow>
          <TimeSlider
            label="Time per word"
            value={settings.seconds}
            text={`${secs(settings.seconds)}, ${secs(settings.seconds * count)} in all`}
            min={0.5}
            max={6}
            onChange={(seconds) => change({ seconds })}
          />
        </fieldset>
      )}
    </>
  );
}

const lightsFor = (size: number) => (size <= 4 ? 5 : size === 5 ? 7 : 10);

function GridDrill({
  onBestLights,
  onBestPairs,
}: {
  onBestLights: (n: number) => void;
  onBestPairs: (n: number) => void;
}) {
  const [version, setVersion] = useState<"lights" | "pairs">("lights");
  const toggle = (
    <Segments
      label="Game"
      options={[["lights", "Lights"], ["pairs", "Pairs"]]}
      value={version}
      onPick={setVersion}
    />
  );
  return version === "lights" ? (
    <LightsDrill toggle={toggle} onBest={onBestLights} />
  ) : (
    <PairsDrill toggle={toggle} onBest={onBestPairs} />
  );
}

function LightsDrill({ toggle, onBest }: { toggle: ReactNode; onBest: (n: number) => void }) {
  const [size, setSize] = useState(4);
  const [board, setBoard] = useState(4);
  const [lit, setLit] = useState<number[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [phase, setPhase] = useState<"idle" | "show" | "tap" | "result">("idle");
  const [note, setNote] = useState("");
  const { after } = useTimer();
  const need = lightsFor(board);

  const deal = () => {
    setBoard(size);
    setLit(pick([...Array(size * size).keys()], lightsFor(size)));
    setPicked([]);
    setNote("");
    setPhase("show");
    after(1400 + size * 120, () => setPhase("tap"));
  };

  const tap = (i: number) => {
    if (phase !== "tap") return;
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length < need ? [...p, i] : p));
  };

  const check = () => {
    const hit = picked.filter((i) => lit.includes(i)).length;
    onBest(hit);
    setPhase("result");
    if (hit < need) setNote(`${hit} of ${need}. Try that size again.`);
    else if (board < 6) {
      setSize(board + 1);
      setNote(`All ${need}. The next board is bigger.`);
    } else setNote("All ten on the biggest board.");
  };

  const color = (i: number) => {
    if (phase === "show") return lit.includes(i) ? "bg-gold" : "bg-white/12";
    if (phase === "result") {
      if (lit.includes(i)) return picked.includes(i) ? "bg-[#2f9e68]" : "bg-gold";
      return picked.includes(i) ? "bg-rust" : "bg-white/12";
    }
    return picked.includes(i) ? "bg-white" : "bg-white/12 hover:bg-white/25";
  };

  return (
    <>
      <StageTop
        left={phase === "tap" ? `${picked.length} of ${need} tapped` : phase === "show" ? "Watch" : `${lightsFor(size)} squares next`}
        right={toggle}
      />
      <div className="flex flex-1 items-center justify-center py-6">
        <div
          className="grid w-full max-w-72 gap-2"
          style={{ gridTemplateColumns: `repeat(${board}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: board * board }, (_, i) => (
            <button
              key={i}
              onClick={() => tap(i)}
              aria-label={`Row ${Math.floor(i / board) + 1}, column ${(i % board) + 1}`}
              aria-pressed={picked.includes(i)}
              className={`aspect-square rounded-lg ${color(i)}`}
            />
          ))}
        </div>
      </div>
      <p className="mb-4 min-h-7 text-center text-white/85" aria-live="polite">
        {note}
      </p>
      <button
        className={`${goldBtn} w-full py-4`}
        disabled={phase === "show" || (phase === "tap" && picked.length < need)}
        onClick={phase === "tap" ? check : deal}
      >
        {phase === "tap" || phase === "show" ? "Check" : phase === "result" ? "Next" : "Start"}
      </button>
    </>
  );
}

type PairCard = { id: number; key: string; value: string };

const PAIR_BOARDS: [number, number][] = [
  [4, 4],
  [4, 6],
  [6, 6],
];

function PairsDrill({ toggle, onBest }: { toggle: ReactNode; onBest: (n: number) => void }) {
  const [kind, setKind] = useState<"number" | "photo">("photo");
  const [level, setLevel] = useState(0);
  const [deck, setDeck] = useState<PairCard[]>([]);
  const [up, setUp] = useState<number[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const { after, clear } = useTimer();
  const cols = PAIR_BOARDS[level][0];
  const cleared = deck.length > 0 && done.length === deck.length / 2;

  const start = (lv: number, k = kind) => {
    clear();
    const [c, r] = PAIR_BOARDS[lv];
    const pairs = (c * r) / 2;
    const values = k === "photo" ? pick(FACES, pairs) : Array.from({ length: pairs }, (_, i) => String(i + 1));
    const cards = values.flatMap((value, i) => [
      { id: i * 2, key: `p${i}`, value },
      { id: i * 2 + 1, key: `p${i}`, value },
    ]);
    setLevel(lv);
    setKind(k);
    setDeck(pick(cards, cards.length));
    setUp([]);
    setDone([]);
    setMoves(0);
  };

  const flip = (card: PairCard) => {
    if (up.length === 2 || up.includes(card.id) || done.includes(card.key)) return;
    const next = [...up, card.id];
    setUp(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    const first = deck.find((d) => d.id === next[0]);
    if (first?.key === card.key) {
      const matched = [...done, card.key];
      setDone(matched);
      setUp([]);
      if (matched.length === deck.length / 2) onBest(deck.length);
    } else after(850, () => setUp([]));
  };

  return (
    <>
      <StageTop
        left={deck.length ? `${done.length} of ${deck.length / 2} pairs, ${moves} ${moves === 1 ? "turn" : "turns"}` : "Find the pairs"}
        right={toggle}
      />
      <div className="flex flex-1 flex-col items-center justify-center gap-5 py-6">
        {deck.length === 0 ? (
          <span className="text-5xl font-bold">Ready?</span>
        ) : (
          <div
            className={`grid w-full gap-2 ${cols === 6 ? "max-w-md" : "max-w-72"}`}
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {deck.map((card, i) => {
              const open = up.includes(card.id) || done.includes(card.key);
              return (
                <button
                  key={card.id}
                  onClick={() => flip(card)}
                  aria-label={open ? `Card ${i + 1}, face up` : `Card ${i + 1}, face down`}
                  className={`flex aspect-square items-center justify-center overflow-hidden rounded-lg text-xl font-bold ${
                    open ? "bg-white text-ink" : "bg-iris hover:bg-[#5048c4]"
                  } ${done.includes(card.key) ? "opacity-60" : ""}`}
                >
                  {open && (kind === "photo" ? <img src={card.value} alt="" className="h-full w-full object-cover" /> : card.value)}
                </button>
              );
            })}
          </div>
        )}
        <Segments
          label="Cards"
          options={[["photo", "Faces"], ["number", "Numbers"]]}
          value={kind}
          onPick={(k) => (deck.length ? start(level, k) : setKind(k))}
        />
      </div>
      {(deck.length === 0 || cleared) && (
        <button className={`${goldBtn} w-full py-4`} onClick={() => start(cleared ? Math.min(level + 1, 2) : 0)}>
          {cleared ? (level < 2 ? "Next board" : "Play again") : "Start"}
        </button>
      )}
    </>
  );
}
