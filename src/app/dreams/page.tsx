"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import { DREAM_CHAPTERS } from "@/lib/dreams/chapters";
import {
  dayKey,
  loadNights,
  lucidCount,
  nightStreak,
  setEvening,
  setMorning,
  type DreamNight,
} from "@/lib/dreams/log";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

export default function DreamsPage() {
  const [tab, setTab] = useState<"chapters" | "night" | "checks">("chapters");

  return (
    <StudioShell title="Dreams" hero="/house/lum-aether-meditation.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        A staircase you walk every night. Gates in order. The last mark is
        lucid dreaming — noticing, while asleep, that you are dreaming. Sleep
        first. Not a diploma of powers. Degrees of light live on{" "}
        <Link href="/you" className="text-[#b4aee0]">
          You
        </Link>
        .
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            ["chapters", "Chapters"],
            ["night", "Every night"],
            ["checks", "Reality checks"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2 text-sm ${tab === id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="dreams"
          chapters={DREAM_CHAPTERS}
          disclaimer="Not a sleep clinic. Not a cure for nightmares. Not a claim of powers. If sleep is breaking you, see a living professional. Gates measure study. The night is the practice."
        />
      ) : tab === "night" ? (
        <Night />
      ) : (
        <Checks />
      )}
    </StudioShell>
  );
}

function Night() {
  const [nights, setNights] = useState<DreamNight[]>([]);
  const [evening, setEve] = useState("Tonight I notice I am dreaming.");
  const [line, setLine] = useState("");
  const [lucid, setLucid] = useState(false);

  useEffect(() => {
    const rows = loadNights();
    setNights(rows);
    const today = rows.find((n) => n.day === dayKey());
    if (today) {
      setEve(today.evening || "Tonight I notice I am dreaming.");
      setLine(today.line);
      setLucid(today.lucid);
    }
  }, []);

  const streak = nightStreak(nights);
  const lucids = lucidCount(nights);

  return (
    <div>
      <HowToPlay
        steps={[
          "Evening: one sentence. Save it before you sleep.",
          "Morning: sensory line. Color, place, object, motion. Write none if there is none.",
          "Mark lucid only if you knew, while asleep, that you were dreaming.",
          "Every night. The staircase does not end when you pass the last gate.",
        ]}
      />
      <p className="mb-6 text-sm text-[#b7b0a6]">
        Streak {streak} night{streak === 1 ? "" : "s"} with a morning line. Lucid
        nights marked: {lucids}.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
            Evening
          </p>
          <textarea
            value={evening}
            onChange={(e) => setEve(e.target.value)}
            rows={3}
            className="mt-3 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-[#eee9e1]"
          />
          <button
            onClick={() => {
              setNights(setEvening(evening.trim() || "Tonight I notice I am dreaming."));
              void grantXp(dailyPracticeSource("dreams-evening"), 8);
            }}
            className="mt-4 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Set tonight
          </button>
        </div>
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
            Morning
          </p>
          <textarea
            value={line}
            onChange={(e) => setLine(e.target.value)}
            rows={3}
            className="mt-3 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-[#eee9e1]"
            placeholder="Blue hallway, wet floor, a key. Or none."
          />
          <label className="mt-3 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={lucid} onChange={(e) => setLucid(e.target.checked)} />
            I knew I was dreaming
          </label>
          <button
            onClick={() => {
              const next = setMorning(line.trim() || "none", lucid);
              setNights(next);
              void grantXp(dailyPracticeSource("dreams"), 8);
              if (lucid) void grantXp("dreams:first-lucid", 25);
              if (nightStreak(next) >= 7) void grantXp("dreams:streak-7", 30);
            }}
            className="mt-4 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Save morning
          </button>
        </div>
      </div>
      <ul className="mt-8 space-y-3">
        {nights
          .filter((n) => n.line || n.evening)
          .slice(0, 14)
          .map((n) => (
            <li key={n.day} className="rounded-2xl border border-[#524e48] bg-[#3a3733] px-4 py-3 text-sm">
              <p className="text-[10px] uppercase tracking-widest text-[#b4aee0]">
                {n.day}
                {n.lucid ? " · lucid" : ""}
              </p>
              {n.evening && <p className="mt-1 italic text-[#b7b0a6]">{n.evening}</p>}
              {n.line && <p className="mt-1 text-[#eee9e1]">{n.line}</p>}
            </li>
          ))}
      </ul>
    </div>
  );
}

function Checks() {
  const [asked, setAsked] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    setN(Number(localStorage.getItem("lum-dreams-checks-v1") || 0) || 0);
  }, []);

  return (
    <div>
      <HowToPlay
        steps={[
          "Press Ask. Mean it: am I dreaming?",
          "Look at your hands. Look at a line of text. Look at a light.",
          "In the day, they stay. In a dream, they often glitch. That is the tell.",
          "Ten honest checks beat a hundred empty ones. Tie them to doors and kettles.",
        ]}
      />
      <p className="mb-4 text-sm text-[#b7b0a6]">Checks meant on this device: {n}</p>
      {!asked ? (
        <button
          onClick={() => setAsked(true)}
          className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
        >
          Ask: am I dreaming?
        </button>
      ) : (
        <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
          <p className="text-2xl font-medium">Look.</p>
          <p className="mt-2 text-[#b7b0a6]">
            Hands. A word on a page. A switch. Do they stay?
          </p>
          <button
            onClick={() => {
              const next = n + 1;
              setN(next);
              localStorage.setItem("lum-dreams-checks-v1", String(next));
              setAsked(false);
              void grantXp(dailyPracticeSource("dreams-check"), 8);
            }}
            className="mt-6 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            I looked
          </button>
        </div>
      )}
    </div>
  );
}
