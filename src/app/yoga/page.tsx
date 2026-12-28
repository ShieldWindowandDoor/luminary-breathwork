"use client";

import { useEffect, useRef, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";
import {
  HOLD_MARKS,
  YOGA_BADGES,
  YOGA_GROUPS,
  YOGA_POSES,
  formatHold,
  loadYogaBadges,
  loadYogaHolds,
  longestHold,
  newBadges,
  poseLabel,
  posesInGroup,
  recordHold,
  saveYogaBadges,
  type YogaHolds,
  type YogaPoseId,
} from "@/lib/yoga/holds";

const SEQUENCE = [
  { name: "Mountain", sanskrit: "Tadasana", seconds: 30, cue: "Feet under hips. Soften the jaw. Stand as if the crown is lifted." },
  { name: "Forward fold", sanskrit: "Uttanasana", seconds: 40, cue: "Hinge at the hips. Knees soft. Let the head hang." },
  { name: "Down dog", sanskrit: "Adho Mukha Svanasana", seconds: 40, cue: "Hands root. Hips high. Pedal the heels if you need to." },
  { name: "Warrior II", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Front knee over ankle. Gaze over the front hand. Then the other side is next." },
  { name: "Warrior II, other side", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Same shape, other leg. Shoulders heavy." },
  { name: "Child", sanskrit: "Balasana", seconds: 40, cue: "Hips toward heels. Forehead rests. This is restore." },
  { name: "Happy baby", sanskrit: "Ananda Balasana", seconds: 40, cue: "On the back. Grab the outer feet or big toes. Knees toward the armpits." },
  { name: "Rest", sanskrit: "Savasana", seconds: 45, cue: "Lie down or sit. This is the pose." },
];

export default function YogaPage() {
  const [tab, setTab] = useState<"holds" | "sequence">("holds");

  return (
    <StudioShell title="Yoga" hero="/house/lum-aether-yoga.jpg">
      <p className="mb-4 max-w-xl text-[#b7b0a6]">
        Holds, not a class. Filter by what a shape is for — stress, hamstrings,
        hips — then time the longest you can stay. Stop if anything hurts.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("holds")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "holds" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Max holds
        </button>
        <button
          onClick={() => setTab("sequence")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "sequence" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Sequence
        </button>
      </div>
      {tab === "holds" ? <MaxHolds /> : <Sequence />}
    </StudioShell>
  );
}

function MaxHolds() {
  const [poseId, setPoseId] = useState<YogaPoseId>(YOGA_POSES[0].id);
  const [groupId, setGroupId] = useState<string>("all");
  const [holds, setHolds] = useState<YogaHolds>({});
  const [badges, setBadges] = useState<string[]>([]);
  const [on, setOn] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [note, setNote] = useState("");
  const [fresh, setFresh] = useState<string[]>([]);
  const started = useRef(0);

  useEffect(() => {
    setHolds(loadYogaHolds());
    setBadges(loadYogaBadges());
  }, []);

  useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - started.current) / 1000));
    }, 200);
    return () => window.clearInterval(id);
  }, [on]);

  const listed = posesInGroup(groupId);
  const pose = listed.find((p) => p.id === poseId) ?? listed[0] ?? YOGA_POSES[0];
  const max = holds[pose.id] || 0;

  const stop = async () => {
    const seconds = Math.floor((Date.now() - started.current) / 1000);
    setOn(false);
    setElapsed(seconds);
    if (seconds < 5) {
      setNote("Under five seconds — not recorded. Accidents do not count.");
      return;
    }
    const result = recordHold(pose.id, seconds);
    setHolds(result.holds);
    const unlocked = newBadges(result.holds, badges);
    if (unlocked.length) {
      const ids = [...badges, ...unlocked.map((b) => b.id)];
      saveYogaBadges(ids);
      setBadges(ids);
      setFresh(unlocked.map((b) => b.name));
      for (const b of unlocked) {
        await grantXp(`yoga:badge:${b.id}`, b.xp);
      }
    } else {
      setFresh([]);
    }
    for (const mark of HOLD_MARKS) {
      if (result.next >= mark && result.prev < mark) {
        await grantXp(`yoga:mark:${pose.id}:${mark}`, 12);
      }
    }
    await grantXp(dailyPracticeSource("yoga"), 8);
    if (result.isBest) {
      setNote(`Personal best for ${poseLabel(pose)}: ${formatHold(result.next)}.`);
    } else {
      setNote(
        `This hold ${formatHold(result.next)}. Best still ${formatHold(result.prev)}.`
      );
    }
  };

  return (
    <div>
      <HowToPlay
        steps={[
          "Pick a grouping, then a shape. Press Hold. The clock counts up.",
          "When you come down, press Stop. Five seconds or more is a record.",
          "A new personal best is saved on this device. Marks at 30s, then 1, 2, 3, 5, 20, 30, 40, 50, and 60 minutes write XP.",
          "Stop if anything hurts. Badges are honor, not a contest with other people.",
        ]}
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          disabled={on}
          onClick={() => {
            setGroupId("all");
            setElapsed(0);
            setNote("");
          }}
          className={`rounded-full px-3 py-1.5 text-xs ${
            groupId === "all" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"
          }`}
        >
          All shapes
        </button>
        {YOGA_GROUPS.map((g) => (
          <button
            key={g.id}
            disabled={on}
            onClick={() => {
              setGroupId(g.id);
              const next = posesInGroup(g.id);
              if (!next.some((p) => p.id === poseId) && next[0]) setPoseId(next[0].id);
              setElapsed(0);
              setNote("");
            }}
            className={`rounded-full px-3 py-1.5 text-xs ${
              groupId === g.id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"
            }`}
          >
            {g.kind === "muscle" ? "Muscle · " : "For · "}
            {g.name}
          </button>
        ))}
      </div>
      {groupId !== "all" && (
        <p className="mb-4 text-sm text-[#b7b0a6]">
          {YOGA_GROUPS.find((g) => g.id === groupId)?.line}
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-2">
          {listed.map((p) => (
            <button
              key={p.id}
              disabled={on}
              onClick={() => {
                setPoseId(p.id);
                setElapsed(0);
                setNote("");
              }}
              className={`w-full rounded-2xl border px-3 py-3 text-left text-sm ${
                p.id === pose.id
                  ? "border-[#8b85d1] bg-[#8b85d1] text-white"
                  : "border-[#524e48] bg-[#3a3733]"
              }`}
            >
              <div>{p.name}</div>
              <div className="text-[11px] italic opacity-80">{p.sanskrit}</div>
              <span className="text-[10px] uppercase tracking-widest opacity-80">
                max {holds[p.id] ? formatHold(holds[p.id]) : "—"}
              </span>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
            {poseLabel(pose)}
          </p>
          <p className="mt-2 text-[#b7b0a6]">{pose.cue}</p>
          <p className="mt-6 font-mono text-6xl tracking-widest">
            {formatHold(on ? elapsed : elapsed || 0)}
          </p>
          <p className="mt-2 text-sm text-[#b7b0a6]">
            Best on this device: {max ? formatHold(max) : "none yet"}. Longest
            any shape: {longestHold(holds) ? formatHold(longestHold(holds)) : "—"}.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {!on ? (
              <button
                onClick={() => {
                  started.current = Date.now();
                  setElapsed(0);
                  setOn(true);
                  setNote("");
                  setFresh([]);
                }}
                className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
              >
                Hold
              </button>
            ) : (
              <button
                onClick={() => void stop()}
                className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
              >
                Stop
              </button>
            )}
          </div>
          {note && <p className="mt-4 text-[#eee9e1]">{note}</p>}
          {fresh.length > 0 && (
            <p className="mt-2 text-[#b4aee0]">Badge: {fresh.join(", ")}</p>
          )}
        </section>
      </div>
      <div className="mt-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
          Badges
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {YOGA_BADGES.map((b) => {
            const got = badges.includes(b.id);
            return (
              <li
                key={b.id}
                className={`rounded-2xl border px-4 py-3 text-sm ${
                  got ? "border-[#8b85d1] bg-[#8b85d1]/20" : "border-[#524e48] opacity-60"
                }`}
              >
                <div className="font-medium">{b.name}</div>
                <p className="text-[#b7b0a6]">{b.line}</p>
                <p className="mt-1 text-[10px] uppercase tracking-widest text-[#b4aee0]">
                  {got ? "earned" : `${b.xp} XP when earned`}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function Sequence() {
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(SEQUENCE[0].seconds);
  const [on, setOn] = useState(false);
  const tick = useRef(0);

  useEffect(() => {
    if (!on) return;
    tick.current = window.setInterval(() => {
      setLeft((n) => {
        if (n > 1) return n - 1;
        setI((idx) => {
          const next = idx + 1;
          if (next >= SEQUENCE.length) {
            setOn(false);
            void grantXp(dailyPracticeSource("yoga"), 8);
            return idx;
          }
          setLeft(SEQUENCE[next].seconds);
          return next;
        });
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(tick.current);
  }, [on]);

  const pose = SEQUENCE[i];
  const done = i === SEQUENCE.length - 1 && !on && left === 0;

  return (
    <div>
      <HowToPlay
        steps={[
          "Press Begin. Each shape has a countdown.",
          "Read the cue, then look away from the screen.",
          "Skip a shape if it is not for you today. The last hold is rest.",
        ]}
      />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
        {i + 1} / {SEQUENCE.length}
      </p>
      <h2 className="mt-2 text-3xl font-medium">
        {done ? "Sequence complete" : poseLabel(pose)}
      </h2>
      <p className="mt-2 max-w-lg text-[#b7b0a6]">{pose.cue}</p>
      <p className="mt-6 font-mono text-5xl tracking-widest">{on ? left : pose.seconds}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {!on && (
          <button
            onClick={() => {
              setI(0);
              setLeft(SEQUENCE[0].seconds);
              setOn(true);
            }}
            className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Begin
          </button>
        )}
        {on && (
          <>
            <button
              onClick={() => {
                if (i < SEQUENCE.length - 1) {
                  setI(i + 1);
                  setLeft(SEQUENCE[i + 1].seconds);
                } else {
                  setOn(false);
                  setLeft(0);
                  void grantXp(dailyPracticeSource("yoga"), 8);
                }
              }}
              className="rounded-full border border-[#524e48] px-5 py-2 text-sm"
            >
              Skip
            </button>
            <button
              onClick={() => setOn(false)}
              className="rounded-full border border-[#524e48] px-5 py-2 text-sm"
            >
              Pause
            </button>
          </>
        )}
      </div>
    </div>
  );
}
