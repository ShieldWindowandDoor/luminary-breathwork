"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import { DREAM_CHAPTERS } from "@/lib/dreams/chapters";
import { DREAM_SIGNS, SIGN_KINDS, type SignKind } from "@/lib/dreams/signs";
import {
  addCustomSign,
  bumpSign,
  loadCustomSigns,
  loadSignHits,
} from "@/lib/dreams/personal";
import {
  dayKey,
  DREAM_BADGES,
  loadDreamBadges,
  loadNights,
  lucidCount,
  newDreamBadges,
  nightStreak,
  weekStrip,
  saveDreamBadges,
  setEvening,
  setMorning,
  type DreamNight,
} from "@/lib/dreams/log";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

export default function DreamsPage() {
  const [tab, setTab] = useState<"chapters" | "night" | "checks" | "signs">("chapters");

  return (
    <StudioShell title="Dreams" hero="/house/lum-aether-meditation.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        A staircase you walk every night. Gates in order. The last mark is
        lucid dreaming — noticing, while asleep, that you are dreaming. Sleep
        first. Not a diploma of powers. Restore shapes live in{" "}
        <Link href="/yoga" className="text-[#b4aee0]">
          yoga
        </Link>
        . Degrees of light live on{" "}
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
            ["signs", "Signs"],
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
      ) : tab === "checks" ? (
        <Checks />
      ) : (
        <Signs />
      )}
    </StudioShell>
  );
}

function Night() {
  const [nights, setNights] = useState<DreamNight[]>([]);
  const [evening, setEve] = useState("Tonight I notice I am dreaming.");
  const [line, setLine] = useState("");
  const [lucid, setLucid] = useState(false);
  const [badges, setBadges] = useState<string[]>([]);
  const [fresh, setFresh] = useState<string[]>([]);

  useEffect(() => {
    const rows = loadNights();
    setNights(rows);
    setBadges(loadDreamBadges());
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
      <p className="mb-4 text-sm text-[#b7b0a6]">
        Streak {streak} {streak === 1 ? "night" : "nights"} with a morning line.
        Lucid nights marked: {lucids}.
      </p>
      <ol className="mb-6 flex gap-2">
        {weekStrip(nights).map((d) => (
          <li
            key={d.day}
            title={d.day}
            className={`flex h-12 w-12 flex-col items-center justify-center rounded-2xl border text-[11px] ${
              d.lucid
                ? "border-[#8b85d1] bg-[#8b85d1]/30"
                : d.morning
                  ? "border-[#8b85d1] bg-[#8b85d1]/10"
                  : d.evening
                    ? "border-[#524e48] bg-[#3a3733]"
                    : "border-[#524e48] opacity-50"
            }`}
          >
            <span>{d.short}</span>
            <span>{d.morning ? "·" : d.evening ? "◦" : ""}</span>
          </li>
        ))}
      </ol>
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
              const unlocked = newDreamBadges(next, badges);
              if (unlocked.length) {
                const ids = [...badges, ...unlocked.map((b) => b.id)];
                saveDreamBadges(ids);
                setBadges(ids);
                setFresh(unlocked.map((b) => b.name));
                for (const b of unlocked) void grantXp(`dreams:badge:${b.id}`, b.xp);
              }
              void grantXp(dailyPracticeSource("dreams"), 8);
            }}
            className="mt-4 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Save morning
          </button>
        </div>
      </div>
      {fresh.length > 0 && (
        <p className="mt-4 text-[#b4aee0]">Badge: {fresh.join(", ")}</p>
      )}
      <ul className="mt-8 grid gap-2 sm:grid-cols-2">
        {DREAM_BADGES.map((b) => (
          <li
            key={b.id}
            className={`rounded-2xl border px-4 py-3 text-sm ${
              badges.includes(b.id) ? "border-[#8b85d1] bg-[#8b85d1]/20" : "border-[#524e48] opacity-60"
            }`}
          >
            <div className="font-medium">{b.name}</div>
            <p className="text-[#b7b0a6]">{b.line}</p>
          </li>
        ))}
      </ul>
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

function Signs() {
  const [kind, setKind] = useState<SignKind | "all">("all");
  const [hits, setHits] = useState<ReturnType<typeof loadSignHits>>({});
  const [custom, setCustom] = useState<ReturnType<typeof loadCustomSigns>>([]);
  const [name, setName] = useState("");
  const [line, setLine] = useState("");

  useEffect(() => {
    setHits(loadSignHits());
    setCustom(loadCustomSigns());
  }, []);

  const listed = kind === "all" ? DREAM_SIGNS : DREAM_SIGNS.filter((s) => s.kind === kind);
  const mine = Object.values(hits)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 5);

  return (
    <div>
      <HowToPlay
        steps={[
          "A sign is a glitch you actually meet in sleep: extra fingers, a page that changes, a house with extra rooms.",
          "By day, use that sign as a check. By morning, tap it if it showed up.",
          "Your top signs are the ones to hunt. This is not a prophecy list.",
        ]}
      />
      {mine.length > 0 && (
        <p className="mb-4 text-sm text-[#b7b0a6]">
          Your loudest signs: {mine.map((s) => `${s.name} (${s.hits})`).join(" · ")}
        </p>
      )}
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          onClick={() => setKind("all")}
          className={`rounded-full px-3 py-1.5 text-sm ${kind === "all" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          All
        </button>
        {SIGN_KINDS.map((k) => (
          <button
            key={k.id}
            onClick={() => setKind(k.id)}
            className={`rounded-full px-3 py-1.5 text-sm ${kind === k.id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
          >
            {k.name}
          </button>
        ))}
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {listed.map((s) => (
          <li key={s.id} className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-4">
            <p className="text-[10px] uppercase tracking-widest text-[#b4aee0]">{s.kind}</p>
            <div className="mt-1 font-medium">{s.name}</div>
            <p className="mt-1 text-sm text-[#b7b0a6]">{s.line}</p>
            <p className="mt-2 text-sm text-[#eee9e1]">{s.check}</p>
            <button
              onClick={() => setHits(bumpSign(s.id, s.name))}
              className="mt-3 rounded-full border border-[#524e48] px-3 py-1 text-sm hover:border-[#8b85d1]"
            >
              It showed · {hits[s.id]?.hits || 0}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
          A sign of your own
        </p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="mt-3 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
        />
        <input
          value={line}
          onChange={(e) => setLine(e.target.value)}
          placeholder="What it looks like"
          className="mt-2 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
        />
        <button
          onClick={() => {
            if (!name.trim()) return;
            setCustom(addCustomSign(name, line));
            setName("");
            setLine("");
          }}
          className="mt-3 rounded-full bg-[#8b85d1] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white"
        >
          Save sign
        </button>
        <ul className="mt-4 space-y-2 text-sm">
          {custom.map((c) => (
            <li key={c.id}>
              <span className="font-medium">{c.name}</span>
              <span className="text-[#b7b0a6]"> — {c.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
