"use client";

import { useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import { PSYCHIC_CHAPTERS } from "@/lib/psychic/chapters";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const COLORS = ["crimson", "gold", "violet", "sea", "ink", "bone"] as const;
const SHAPES = ["circle", "square", "triangle", "star", "cross"] as const;
const NUMBERS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

export default function PsychicPage() {
  const [tab, setTab] = useState<"chapters" | "skills">("chapters");

  return (
    <StudioShell title="Psychic training" hero="/house/lum-hero-esp.jpg">
      <p className="mb-4 max-w-2xl text-[#eee9e1]">
        The history, the methods and the odds, with exercises you can do at
        home. Then test yourself against chance.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("chapters")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "chapters" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Chapters
        </button>
        <button
          onClick={() => setTab("skills")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "skills" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Guessing drill
        </button>
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="psychic"
          chapters={PSYCHIC_CHAPTERS}
        />
      ) : (
        <Skills />
      )}
    </StudioShell>
  );
}

function Skills() {
  const [mode, setMode] = useState<"color" | "shape" | "number">("color");
  const [locked, setLocked] = useState(false);
  const [guess, setGuess] = useState<string>("");
  const [target, setTarget] = useState<string>("");
  const [hits, setHits] = useState(0);
  const [n, setN] = useState(0);
  const [expected, setExpected] = useState(0);

  const pool = mode === "color" ? COLORS : mode === "shape" ? SHAPES : NUMBERS;

  return (
    <div>
      <HowToPlay
        steps={[
          "Choose color, shape or digit.",
          "Tap the first one that comes to mind. The computer then draws at random and shows you.",
          "Luck gets 1 in 6 colors, 1 in 5 shapes and 1 in 10 digits.",
        ]}
      />
      <div className="mb-4 flex gap-2">
        <button
          className={`rounded-full px-4 py-2 text-sm ${mode === "color" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
          onClick={() => {
            setMode("color");
            setLocked(false);
            setGuess("");
            setTarget("");
          }}
        >
          Hidden color
        </button>
        <button
          className={`rounded-full px-4 py-2 text-sm ${mode === "shape" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
          onClick={() => {
            setMode("shape");
            setLocked(false);
            setGuess("");
            setTarget("");
          }}
        >
          Hidden shape
        </button>
        <button
          className={`rounded-full px-4 py-2 text-sm ${mode === "number" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
          onClick={() => {
            setMode("number");
            setLocked(false);
            setGuess("");
            setTarget("");
          }}
        >
          Hidden digit
        </button>
      </div>
      <p className="mb-4 text-sm text-[#b7b0a6]">
        {n ? `${hits} / ${n} hits.` : "Make your first guess."} Luck alone would average{" "}
        {n ? expected.toFixed(1) : "—"}.
      </p>
      {!locked ? (
        <div className="flex flex-wrap gap-2">
          {pool.map((x) => (
            <button
              key={x}
              onClick={() => {
                const t = pool[Math.floor(Math.random() * pool.length)];
                const ok = x === t;
                setGuess(x);
                setTarget(t);
                setLocked(true);
                setHits((h) => h + (ok ? 1 : 0));
                setN((k) => k + 1);
                setExpected((e) => e + 1 / pool.length);
                void grantXp(dailyPracticeSource("psychic"), 8);
              }}
              className="rounded-full border border-[#524e48] px-4 py-2 capitalize hover:border-[#8b85d1]"
            >
              {x}
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
          <p>
            You said <span className="capitalize">{guess}</span>. Target was{" "}
            <span className="capitalize">{target}</span>.{" "}
            {guess === target ? "Hit." : "Miss."}
          </p>
          <button
            onClick={() => {
              setLocked(false);
              setGuess("");
              setTarget("");
            }}
            className="mt-4 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
