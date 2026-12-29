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
    <StudioShell title="Dreams" hero="/house/lum-hero-meditation.jpg">
      <p className="mb-4 max-w-2xl text-soft">
        Remember your dreams, spot the signs, and learn to notice that you are
        dreaming while you are still asleep. For poses that help you wind down,
        try{" "}
        <Link href="/yoga" className="text-iris">
          yoga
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
            className={`rounded-[10px] px-4 py-2 text-sm ${tab === id ? "bg-iris text-white" : "border border-edge bg-white"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="dreams"
          chapters={DREAM_CHAPTERS}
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
  const [evening, setEve] = useState("Tonight I will notice when I am dreaming.");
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
      setEve(today.evening || "Tonight I will notice when I am dreaming.");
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
          "Before bed, write one sentence about what you want to notice, and save it.",
          "When you wake, write down anything you remember: colors, places, people, objects.",
          "Tick the box if you knew you were dreaming while it was happening.",
        ]}
      />
      <p className="mb-4 text-sm text-soft">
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
                ? "border-iris bg-iris/30"
                : d.morning
                  ? "border-iris bg-iris/10"
                  : d.evening
                    ? "border-line bg-white"
                    : "border-line opacity-50"
            }`}
          >
            <span>{d.short}</span>
            <span>{d.morning ? "·" : d.evening ? "◦" : ""}</span>
          </li>
        ))}
      </ol>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-white p-6">
          <p className="text-sm font-semibold text-iris">
            Evening
          </p>
          <textarea
            value={evening}
            onChange={(e) => setEve(e.target.value)}
            rows={3}
            className="mt-3 w-full rounded-xl border border-edge bg-paper px-3 py-2 text-ink"
          />
          <button
            onClick={() => {
              setNights(setEvening(evening.trim() || "Tonight I will notice when I am dreaming."));
              void grantXp(dailyPracticeSource("dreams-evening"), 8);
            }}
            className="mt-4 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
          >
            Save for tonight
          </button>
        </div>
        <div className="rounded-3xl border border-line bg-white p-6">
          <p className="text-sm font-semibold text-iris">
            Morning
          </p>
          <textarea
            value={line}
            onChange={(e) => setLine(e.target.value)}
            rows={3}
            className="mt-3 w-full rounded-xl border border-edge bg-paper px-3 py-2 text-ink"
            placeholder="A blue hallway, a wet floor, a key"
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
            className="mt-4 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
          >
            Save morning
          </button>
        </div>
      </div>
      {fresh.length > 0 && (
        <p className="mt-4 text-iris">Badge: {fresh.join(", ")}</p>
      )}
      <ul className="mt-8 grid gap-2 sm:grid-cols-2">
        {DREAM_BADGES.map((b) => (
          <li
            key={b.id}
            className={`rounded-2xl border px-4 py-3 text-sm ${
              badges.includes(b.id) ? "border-iris bg-iris-soft" : "border-line opacity-60"
            }`}
          >
            <div className="font-medium">{b.name}</div>
            <p className="text-soft">{b.line}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-8 space-y-3">
        {nights
          .filter((n) => n.line || n.evening)
          .slice(0, 14)
          .map((n) => (
            <li key={n.day} className="rounded-2xl border border-line bg-white px-4 py-3 text-sm">
              <p className="text-[10px] text-iris">
                {n.day}
                {n.lucid ? " · lucid" : ""}
              </p>
              {n.evening && <p className="mt-1 italic text-soft">{n.evening}</p>}
              {n.line && <p className="mt-1 text-ink">{n.line}</p>}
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
          "Ask yourself whether you are dreaming, and take the question seriously.",
          "Look at your hands, then read a line of text twice.",
          "In a dream, hands often look wrong and text often changes. Awake, both stay the same.",
          "Do it about ten times a day. Tie it to something you already do, like walking through a door.",
        ]}
      />
      <p className="mb-4 text-sm text-soft">Checks done: {n}</p>
      {!asked ? (
        <button
          onClick={() => setAsked(true)}
          className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
        >
          Ask: am I dreaming?
        </button>
      ) : (
        <div className="rounded-3xl border border-line bg-white p-6">
          <p className="text-2xl font-medium">Look.</p>
          <p className="mt-2 text-soft">
            Look at your hands, then read something twice. Did anything change?
          </p>
          <button
            onClick={() => {
              const next = n + 1;
              setN(next);
              localStorage.setItem("lum-dreams-checks-v1", String(next));
              setAsked(false);
              void grantXp(dailyPracticeSource("dreams-check"), 8);
            }}
            className="mt-6 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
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
          "A dream sign is something odd that shows up in your dreams, like extra fingers or a house with extra rooms.",
          "Each morning, tap any sign that appeared.",
          "Your most common signs are the best ones to watch for during the day.",
        ]}
      />
      {mine.length > 0 && (
        <p className="mb-4 text-sm text-soft">
          Your most common signs: {mine.map((s) => `${s.name} (${s.hits})`).join(" · ")}
        </p>
      )}
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          onClick={() => setKind("all")}
          className={`rounded-[10px] px-3 py-1.5 text-sm ${kind === "all" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          All
        </button>
        {SIGN_KINDS.map((k) => (
          <button
            key={k.id}
            onClick={() => setKind(k.id)}
            className={`rounded-[10px] px-3 py-1.5 text-sm ${kind === k.id ? "bg-iris text-white" : "border border-edge bg-white"}`}
          >
            {k.name}
          </button>
        ))}
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {listed.map((s) => (
          <li key={s.id} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-[10px] text-iris">{s.kind}</p>
            <div className="mt-1 font-medium">{s.name}</div>
            <p className="mt-1 text-sm text-soft">{s.line}</p>
            <p className="mt-2 text-sm text-ink">{s.check}</p>
            <button
              onClick={() => setHits(bumpSign(s.id, s.name))}
              className="mt-3 rounded-[10px] border border-edge px-3 py-1 text-sm hover:border-iris"
            >
              Seen · {hits[s.id]?.hits || 0}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-3xl border border-line bg-white p-6">
        <p className="text-sm font-semibold text-iris">
          A sign of your own
        </p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="mt-3 w-full rounded-xl border border-edge bg-paper px-3 py-2"
        />
        <input
          value={line}
          onChange={(e) => setLine(e.target.value)}
          placeholder="What it looks like"
          className="mt-2 w-full rounded-xl border border-edge bg-paper px-3 py-2"
        />
        <button
          onClick={() => {
            if (!name.trim()) return;
            setCustom(addCustomSign(name, line));
            setName("");
            setLine("");
          }}
          className="mt-3 rounded-[10px] bg-iris px-4 py-2 text-sm font-semibold text-white"
        >
          Save sign
        </button>
        <ul className="mt-4 space-y-2 text-sm">
          {custom.map((c) => (
            <li key={c.id}>
              <span className="font-medium">{c.name}</span>
              <span className="text-soft">: {c.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
