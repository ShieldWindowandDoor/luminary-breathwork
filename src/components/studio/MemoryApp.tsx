"use client";

import { useEffect, useRef, useState } from "react";
import { digits, FACES, letters, people, pick, WORDS, type Person } from "@/lib/memory/banks";
import { loadMemoryBests, saveMemoryBest, type MemoryId } from "@/lib/memory/scores";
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
const field =
  "rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-[#eee9e1]";

type Mode = Exclude<MemoryId, "pairs">;

const HELP: Record<Exclude<Mode, "pairs">, string[]> = {
  span: [
    "This game is numbers, not words. Ignore the tab name.",
    "Press Flash numbers. A string of digits appears, then turns into dots.",
    "Type those digits in the box (spaces are fine) and press Check.",
    "Forward = same order. Backward = last digit first.",
    "Get it right and the next round is one digit longer.",
  ],
  nback: [
    "Letters appear one at a time in the big box.",
    "1-back means: tap Match when this letter is the same as the one just before it.",
    "2-back means: same as two letters ago. 3-back is three ago.",
    "Don’t tap when it isn’t a repeat. False taps lower the score.",
  ],
  names: [
    "Press New round. Six photos appear with names for 14 seconds.",
    "Then you see a photo with no name and no letter. Pick who it is from four names.",
    "Names are new every round. The same face will not keep the same name.",
    "Five questions. The letter of the name is not on the picture.",
  ],
  words: [
    "Press Show list. Twelve words appear for ten seconds, then they hide.",
    "Type any you remember, separated by spaces or commas.",
    "You don’t need all twelve. Score counts how many you hit.",
  ],
  grid: [
    "Lights: press Flash. Some squares light, then go dark. Tap those same squares, then Check.",
    "Get them all and the grid grows: 4×4, then 5×5, then 6×6.",
    "Flip: the kids’ matching game. Cards start face down.",
    "Choose Numbers or Pictures. Flip two. Twins stay up. Misses flip back.",
    "Clear the board and the next one is bigger.",
  ],
};

export default function MemoryApp() {
  const [mode, setMode] = useState<Mode>("span");
  const [bests, setBests] = useState(loadMemoryBests);

  const mark = (id: MemoryId, score: number) => {
    setBests(saveMemoryBest(id, score));
    void grantXp(dailyPracticeSource("memory"), 8);
  };

  return (
    <div>
      <p className="mb-5 max-w-xl text-[#b7b0a6]">
        Pick a drill. Open How to play if the rules aren’t obvious. Bests stay on
        this device.
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ["span", "Numbers"],
            ["nback", "Match"],
            ["names", "Names"],
            ["words", "Word list"],
            ["grid", "Grid"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            className={mode === id ? pillOn : pill}
            onClick={() => setMode(id)}
          >
            {label}
            {bests[id] ? ` · ${bests[id]}` : ""}
          </button>
        ))}
      </div>
      <HowToPlay key={mode} steps={HELP[mode]} />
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
    </div>
  );
}

function SpanDrill({ onBest }: { onBest: (n: number) => void }) {
  const [len, setLen] = useState(4);
  const [back, setBack] = useState(false);
  const [secret, setSecret] = useState("");
  const [show, setShow] = useState(false);
  const [guess, setGuess] = useState("");
  const [note, setNote] = useState("");
  const timer = useRef(0);

  const deal = () => {
    window.clearTimeout(timer.current);
    const s = digits(len);
    setSecret(s);
    setGuess("");
    setNote("");
    setShow(true);
    timer.current = window.setTimeout(() => setShow(false), 900 + len * 260);
  };

  const check = () => {
    if (!secret) {
      setNote("Press Flash numbers first. Then type the digits you saw.");
      return;
    }
    const want = back ? [...secret].reverse().join("") : secret;
    const got = guess.replace(/\D/g, "");
    if (!got) {
      setNote("Type the digits that flashed in the box — not the name of the drill.");
      return;
    }
    if (got === want) {
      onBest(len);
      setLen((n) => n + 1);
      setNote("Right. Next round is one digit longer.");
    } else setNote(`Those digits were ${want}. Stay at ${len}.`);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button className={back ? pill : pillOn} onClick={() => setBack(false)}>
          Forward
        </button>
        <button className={back ? pillOn : pill} onClick={() => setBack(true)}>
          Backward
        </button>
      </div>
      <p className="mb-3 text-sm text-[#b4aee0]">{len} digits this round</p>
      <div className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-8 text-center text-4xl tracking-[0.35em]">
        {show ? secret : secret ? "•".repeat(len) : "Press Flash numbers"}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className={btn} onClick={deal}>
          Flash numbers
        </button>
        <input
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
          className={`${field} min-w-40 flex-1 rounded-full`}
          placeholder={back ? "Last digit first" : "Type the digits"}
          inputMode="numeric"
        />
        <button className={ghost} onClick={check}>
          Check
        </button>
      </div>
      {note && <p className="mt-3 text-[#eee9e1]">{note}</p>}
    </div>
  );
}

function NBackDrill({ onBest }: { onBest: (n: number) => void }) {
  const [n, setN] = useState(2);
  const [run, setRun] = useState(false);
  const [i, setI] = useState(-1);
  const [stream, setStream] = useState<string[]>([]);
  const [hits, setHits] = useState(0);
  const [miss, setMiss] = useState(0);
  const [fa, setFa] = useState(0);
  const answered = useRef(false);

  useEffect(() => {
    if (!run || i < 0) return;
    if (i >= stream.length) {
      setRun(false);
      onBest(Math.max(0, hits - fa));
      return;
    }
    answered.current = false;
    const t = window.setTimeout(() => {
      if (!answered.current && i >= n && stream[i] === stream[i - n]) {
        setMiss((m) => m + 1);
      }
      setI((x) => x + 1);
    }, 1800);
    return () => window.clearTimeout(t);
    // hits/fa captured at end of stream only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, i, n, stream]);

  const start = () => {
    setStream(letters(20));
    setI(0);
    setHits(0);
    setMiss(0);
    setFa(0);
    setRun(true);
  };

  const match = () => {
    if (!run || i < n || answered.current) return;
    answered.current = true;
    if (stream[i] === stream[i - n]) setHits((h) => h + 1);
    else setFa((f) => f + 1);
  };

  const letter = run && i >= 0 && i < stream.length ? stream[i] : "";

  return (
    <div>
      <p className="mb-3 text-sm text-[#b7b0a6]">
        Tap Match when this letter is the same as {n === 1 ? "the one before it" : `${n} letters ago`}.
      </p>
      <div className="mb-3 flex gap-2">
        {[1, 2, 3].map((k) => (
          <button
            key={k}
            className={n === k ? pillOn : pill}
            onClick={() => !run && setN(k)}
          >
            {k}-back
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={run ? match : start}
        className="flex h-52 w-full items-center justify-center rounded-2xl border border-[#524e48] bg-[#3a3733] text-6xl font-medium"
      >
        {run ? letter : "Start"}
      </button>
      <p className="mt-3 text-sm text-[#b4aee0]">
        Hits {hits} · misses {miss} · false {fa}
        {!run && stream.length > 0 && i >= stream.length
          ? ` · score ${Math.max(0, hits - fa)}`
          : ""}
      </p>
    </div>
  );
}

function NamesDrill({ onBest }: { onBest: (n: number) => void }) {
  const [cast, setCast] = useState<Person[]>([]);
  const [queue, setQueue] = useState<Person[]>([]);
  const [phase, setPhase] = useState<"idle" | "study" | "quiz">("idle");
  const [q, setQ] = useState(0);
  const [opts, setOpts] = useState<string[]>([]);
  const [right, setRight] = useState(0);
  const [note, setNote] = useState("");

  const begin = () => {
    const next = people(6);
    const order = pick(next, next.length);
    setCast(next);
    setQueue(order);
    setPhase("study");
    setRight(0);
    setQ(0);
    setNote("");
    window.setTimeout(() => {
      setPhase("quiz");
      dealQ(order, 0, 0);
    }, 14000);
  };

  const dealQ = (list: Person[], qi: number, score: number) => {
    if (qi >= 5) {
      onBest(score);
      setNote(`Round over. ${score} / 5.`);
      setPhase("idle");
      return;
    }
    const person = list[qi];
    const names = list.map((p) => `${p.first} ${p.last}`);
    const wrong = pick(
      names.filter((n) => n !== `${person.first} ${person.last}`),
      3
    );
    setOpts(pick([`${person.first} ${person.last}`, ...wrong], 4));
    setQ(qi);
  };

  const answer = (name: string) => {
    const person = queue[q];
    const ok = name === `${person.first} ${person.last}`;
    const score = right + (ok ? 1 : 0);
    setRight(score);
    dealQ(queue, q + 1, score);
  };

  return (
    <div>
      <p className="mb-3 text-sm text-[#b7b0a6]">
        Study six photos and names. Pairings are random each round — faces do not keep a name.
      </p>
      {phase === "idle" && (
        <button className={btn} onClick={begin}>
          New round
        </button>
      )}
      {phase === "study" && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {cast.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-4 text-center"
            >
              <img
                src={p.photo}
                alt=""
                className="mx-auto mb-2 h-28 w-28 rounded-full object-cover"
              />
              <p className="font-medium">
                {p.first} {p.last}
              </p>
            </div>
          ))}
        </div>
      )}
      {phase === "quiz" && queue[q] && (
        <div>
          <img
            src={queue[q].photo}
            alt="Who is this?"
            className="mx-auto mb-4 h-36 w-36 rounded-full object-cover"
          />
          <div className="grid gap-2 sm:grid-cols-2">
            {opts.map((name) => (
              <button key={name} className={ghost} onClick={() => answer(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
      )}
      {note && <p className="mt-3 text-[#eee9e1]">{note}</p>}
    </div>
  );
}

function WordsDrill({ onBest }: { onBest: (n: number) => void }) {
  const [list, setList] = useState<string[]>([]);
  const [show, setShow] = useState(false);
  const [recall, setRecall] = useState("");
  const [note, setNote] = useState("");

  const deal = () => {
    const next = pick(WORDS, 12);
    setList(next);
    setRecall("");
    setNote("");
    setShow(true);
    window.setTimeout(() => setShow(false), 10000);
  };

  const check = () => {
    const got = new Set(
      recall
        .toLowerCase()
        .split(/[\s,]+/)
        .map((w) => w.replace(/[^a-z]/g, ""))
        .filter(Boolean)
    );
    const n = list.filter((w) => got.has(w)).length;
    onBest(n);
    setNote(`${n} / 12. Missed: ${list.filter((w) => !got.has(w)).join(", ")}`);
  };

  return (
    <div>
      <p className="mb-3 text-sm text-[#b7b0a6]">
        Twelve words, ten seconds. Type any you still have.
      </p>
      {show ? (
        <ul className="grid grid-cols-2 gap-2 rounded-2xl border border-[#524e48] bg-[#3a3733] p-5 sm:grid-cols-3">
          {list.map((w) => (
            <li key={w} className="text-lg">
              {w}
            </li>
          ))}
        </ul>
      ) : (
        <>
          <button className={btn} onClick={deal}>
            Show list
          </button>
          {list.length > 0 && (
            <div className="mt-4">
              <textarea
                value={recall}
                onChange={(e) => setRecall(e.target.value)}
                className={`${field} min-h-28 w-full`}
                placeholder="Type the words you remember"
              />
              <button className={`${ghost} mt-2`} onClick={check}>
                Score
              </button>
            </div>
          )}
        </>
      )}
      {note && <p className="mt-3 text-[#eee9e1]">{note}</p>}
    </div>
  );
}

function lightsFor(size: number) {
  if (size <= 4) return 5;
  if (size === 5) return 7;
  return 10;
}

function GridDrill({
  onBestLights,
  onBestPairs,
}: {
  onBestLights: (n: number) => void;
  onBestPairs: (n: number) => void;
}) {
  const [version, setVersion] = useState<"lights" | "flip">("lights");
  const [size, setSize] = useState(4);
  const [lit, setLit] = useState<number[]>([]);
  const [pickSet, setPickSet] = useState<number[]>([]);
  const [show, setShow] = useState(false);
  const [note, setNote] = useState("");
  const cells = size * size;
  const need = lightsFor(size);

  const deal = (nextSize = size) => {
    const n = nextSize * nextSize;
    const count = lightsFor(nextSize);
    setLit(pick([...Array(n).keys()], count));
    setPickSet([]);
    setNote("");
    setShow(true);
    window.setTimeout(() => setShow(false), 1400 + nextSize * 120);
  };

  const tap = (i: number) => {
    if (show || !lit.length) return;
    setPickSet((p) =>
      p.includes(i) ? p.filter((x) => x !== i) : [...p, i].slice(0, need)
    );
  };

  const check = () => {
    const hit = pickSet.filter((i) => lit.includes(i)).length;
    const perfect = hit === need && pickSet.length === need;
    onBestLights(perfect ? size : hit);
    if (perfect && size < 6) {
      const grown = size + 1;
      setSize(grown);
      setNote(`All ${need}. Grid is now ${grown}×${grown}.`);
      window.setTimeout(() => deal(grown), 700);
    } else if (perfect) {
      setNote(`All ${need} on a 6×6. That’s the top of this drill.`);
    } else {
      setNote(`${hit} of ${need}. Stay on ${size}×${size}.`);
    }
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button className={version === "lights" ? pillOn : pill} onClick={() => setVersion("lights")}>
          Lights
        </button>
        <button className={version === "flip" ? pillOn : pill} onClick={() => setVersion("flip")}>
          Flip
        </button>
      </div>
      {version === "flip" ? (
        <PairsDrill onBest={onBestPairs} />
      ) : (
        <>
          <p className="mb-3 text-sm text-[#b7b0a6]">
            {size}×{size} board. {need} squares light up. Get them all and it grows.
          </p>
          <div
            className="grid max-w-md gap-2"
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: cells }, (_, i) => {
              const on = show ? lit.includes(i) : pickSet.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => tap(i)}
                  className={`aspect-square rounded-lg border ${
                    on
                      ? "border-[#8b85d1] bg-[#8b85d1]"
                      : "border-[#524e48] bg-[#3a3733]"
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className={btn} onClick={() => deal()}>
              Flash
            </button>
            <button className={ghost} onClick={check} disabled={show || !lit.length}>
              Check
            </button>
          </div>
          {note && <p className="mt-3 text-[#eee9e1]">{note}</p>}
        </>
      )}
    </div>
  );
}

type PairCard = { id: number; key: string; face: "number" | "photo"; value: string };

function dealPairs(cols: number, rows: number, kind: "number" | "photo"): PairCard[] {
  const pairs = (cols * rows) / 2;
  const keys =
    kind === "photo"
      ? pick(FACES, pairs)
      : Array.from({ length: pairs }, (_, i) => String(i + 1));
  const doubled = keys.flatMap((value, i) => [
    { id: i * 2, key: `p${i}`, face: kind, value } as PairCard,
    { id: i * 2 + 1, key: `p${i}`, face: kind, value } as PairCard,
  ]);
  return pick(doubled, doubled.length);
}

function PairsDrill({ onBest }: { onBest: (n: number) => void }) {
  const [kind, setKind] = useState<"number" | "photo">("number");
  const [cols, setCols] = useState(4);
  const [rows, setRows] = useState(4);
  const [deck, setDeck] = useState<PairCard[]>([]);
  const [up, setUp] = useState<number[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [lock, setLock] = useState(false);
  const [moves, setMoves] = useState(0);
  const [note, setNote] = useState("");

  const start = (c = cols, r = rows, k = kind) => {
    setCols(c);
    setRows(r);
    setKind(k);
    setDeck(dealPairs(c, r, k));
    setUp([]);
    setDone([]);
    setLock(false);
    setMoves(0);
    setNote("");
  };

  const flip = (id: number) => {
    if (lock || up.includes(id)) return;
    const card = deck.find((d) => d.id === id);
    if (!card || done.includes(card.key)) return;
    const next = [...up, id];
    setUp(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    const [a, b] = next.map((i) => deck.find((d) => d.id === i)!);
    if (a.key === b.key) {
      const matched = [...done, a.key];
      setDone(matched);
      setUp([]);
      const total = (cols * rows) / 2;
      if (matched.length === total) {
        onBest(cols * rows);
        if (cols === 4 && rows === 4) {
          setNote("Cleared. Next board is 4×6.");
          window.setTimeout(() => start(4, 6, kind), 800);
        } else if (cols === 4 && rows === 6) {
          setNote("Cleared. Next board is 6×6.");
          window.setTimeout(() => start(6, 6, kind), 800);
        } else {
          setNote("Cleared a 6×6. That’s the top of this drill.");
        }
      }
    } else {
      setLock(true);
      window.setTimeout(() => {
        setUp([]);
        setLock(false);
      }, 800);
    }
  };

  return (
    <div>
      <p className="mb-3 text-sm text-[#b7b0a6]">
        Flip two cards. Find the twins. {cols}×{rows}
        {moves ? ` · ${moves} turns` : ""}.
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        <button className={kind === "number" ? pillOn : pill} onClick={() => start(cols, rows, "number")}>
          Numbers
        </button>
        <button className={kind === "photo" ? pillOn : pill} onClick={() => start(cols, rows, "photo")}>
          Pictures
        </button>
      </div>
      {deck.length === 0 ? (
        <button className={btn} onClick={() => start(4, 4, kind)}>
          Deal
        </button>
      ) : (
        <div
          className="grid max-w-lg gap-2"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {deck.map((card) => {
            const open = up.includes(card.id) || done.includes(card.key);
            return (
              <button
                key={card.id}
                onClick={() => flip(card.id)}
                className={`aspect-square overflow-hidden rounded-lg border text-lg font-semibold ${
                  open
                    ? "border-[#8b85d1] bg-[#3a3733]"
                    : "border-[#524e48] bg-[#2c2a27]"
                }`}
              >
                {open && card.face === "photo" ? (
                  <img src={card.value} alt="" className="h-full w-full object-cover" />
                ) : open ? (
                  card.value
                ) : (
                  ""
                )}
              </button>
            );
          })}
        </div>
      )}
      {note && <p className="mt-3 text-[#eee9e1]">{note}</p>}
    </div>
  );
}
