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
import { YOGA_SEQUENCES, sequenceById } from "@/lib/yoga/sequences";

export default function YogaPage() {
  const [tab, setTab] = useState<"holds" | "sequence">("holds");

  return (
    <StudioShell title="Yoga" hero="/house/lum-hero-yoga.jpg">
      <p className="mb-4 max-w-xl text-soft">
        Choose a pose by what it helps, such as stress, hamstrings or hips, then
        time your longest hold. Stop if anything hurts.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("holds")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "holds" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Max holds
        </button>
        <button
          onClick={() => setTab("sequence")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "sequence" ? "bg-iris text-white" : "border border-edge bg-white"}`}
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
      setNote("Holds are saved from five seconds up.");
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
          "Choose a pose, get into it, and press Hold.",
          "Press Stop when you come out. Holds of five seconds or more are saved.",
          "You earn XP and badges as your holds get longer.",
          "Come out of the pose if anything hurts.",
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
          className={`rounded-[10px] px-3 py-1.5 text-xs ${
            groupId === "all" ? "bg-iris text-white" : "border border-edge bg-white"
          }`}
        >
          All poses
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
            className={`rounded-[10px] px-3 py-1.5 text-xs ${
              groupId === g.id ? "bg-iris text-white" : "border border-edge bg-white"
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>
      {groupId !== "all" && (
        <p className="mb-4 text-sm text-soft">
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
                  ? "border-iris bg-iris text-white"
                  : "border-line bg-white"
              }`}
            >
              <div>{p.name}</div>
              <div className="text-[11px] italic opacity-80">{p.sanskrit}</div>
              <span className="text-[10px] opacity-80">
                {holds[p.id] ? `best ${formatHold(holds[p.id])}` : "no hold yet"}
              </span>
            </button>
          ))}
        </aside>
        <section className="rounded-3xl border border-line bg-white p-6">
          <p className="text-sm font-semibold text-iris">
            {poseLabel(pose)}
          </p>
          <p className="mt-2 text-soft">{pose.cue}</p>
          <p className="mt-6 font-mono text-6xl tracking-widest">
            {formatHold(on ? elapsed : elapsed || 0)}
          </p>
          <p className="mt-2 text-sm text-soft">
            Your best: {max ? formatHold(max) : "none yet"}. Longest in any pose: {longestHold(holds) ? formatHold(longestHold(holds)) : "none yet"}.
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
                className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
              >
                Hold
              </button>
            ) : (
              <button
                onClick={() => void stop()}
                className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
              >
                Stop
              </button>
            )}
          </div>
          {note && <p className="mt-4 text-ink">{note}</p>}
          {fresh.length > 0 && (
            <p className="mt-2 text-iris">Badge: {fresh.join(", ")}</p>
          )}
        </section>
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-iris">
          Badges
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {YOGA_BADGES.map((b) => {
            const got = badges.includes(b.id);
            return (
              <li
                key={b.id}
                className={`rounded-2xl border px-4 py-3 text-sm ${
                  got ? "border-iris bg-iris-soft" : "border-line opacity-60"
                }`}
              >
                <div className="font-medium">{b.name}</div>
                <p className="text-soft">{b.line}</p>
                <p className="mt-1 text-[10px] text-iris">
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
  const [seqId, setSeqId] = useState(YOGA_SEQUENCES[0].id);
  const seq = sequenceById(seqId);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(seq.steps[0].seconds);
  const [on, setOn] = useState(false);
  const tick = useRef(0);

  useEffect(() => {
    if (!on) return;
    tick.current = window.setInterval(() => {
      setLeft((n) => {
        if (n > 1) return n - 1;
        setI((idx) => {
          const next = idx + 1;
          if (next >= seq.steps.length) {
            setOn(false);
            void grantXp(dailyPracticeSource("yoga"), 8);
            return idx;
          }
          setLeft(seq.steps[next].seconds);
          return next;
        });
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(tick.current);
  }, [on, seq]);

  const pose = seq.steps[i] ?? seq.steps[0];
  const done = i === seq.steps.length - 1 && !on && left === 0;

  return (
    <div>
      <HowToPlay
        steps={[
          "Choose a sequence and press Begin. Each pose has its own countdown.",
          "Read the instruction, then look away from the screen and hold the pose.",
          "Skip any pose that feels wrong today.",
        ]}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {YOGA_SEQUENCES.map((s) => (
          <button
            key={s.id}
            disabled={on}
            onClick={() => {
              setSeqId(s.id);
              setI(0);
              setLeft(s.steps[0].seconds);
              setOn(false);
            }}
            className={`rounded-[10px] px-4 py-2 text-sm ${
              seqId === s.id ? "bg-iris text-white" : "border border-edge bg-white"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <p className="mb-4 max-w-lg text-sm text-soft">{seq.line}</p>
      <p className="text-sm font-semibold text-iris">
        {i + 1} / {seq.steps.length}
      </p>
      <h2 className="mt-2 text-3xl font-medium">
        {done ? "Sequence complete" : poseLabel(pose)}
      </h2>
      <p className="mt-2 max-w-lg text-soft">{pose.cue}</p>
      <p className="mt-6 font-mono text-5xl tracking-widest">{on ? left : pose.seconds}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {!on && (
          <button
            onClick={() => {
              setI(0);
              setLeft(seq.steps[0].seconds);
              setOn(true);
            }}
            className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
          >
            Begin
          </button>
        )}
        {on && (
          <>
            <button
              onClick={() => {
                if (i < seq.steps.length - 1) {
                  setI(i + 1);
                  setLeft(seq.steps[i + 1].seconds);
                } else {
                  setOn(false);
                  setLeft(0);
                  void grantXp(dailyPracticeSource("yoga"), 8);
                }
              }}
              className="rounded-[10px] border border-edge px-5 py-2 text-sm"
            >
              Skip
            </button>
            <button
              onClick={() => setOn(false)}
              className="rounded-[10px] border border-edge px-5 py-2 text-sm"
            >
              Pause
            </button>
          </>
        )}
      </div>
    </div>
  );
}
