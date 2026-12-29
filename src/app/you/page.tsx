"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";
import AuthPanel from "@/components/AuthPanel";
import LightLadder from "@/components/studio/LightLadder";
import { gameLabel, localBests, publishLocalBests, saveDisplayName } from "@/lib/house";
import { formatHold, loadYogaBadges, YOGA_BADGES } from "@/lib/yoga/holds";
import { loadXp, type XpState } from "@/lib/xp";
import { XP_RULES } from "@/lib/xp-catalog";
import { loadHousePathRows } from "@/lib/house-paths";
import { dayKey, DREAM_BADGES, loadDreamBadges, loadNights, nightStreak } from "@/lib/dreams/log";

export default function YouPage() {
  const [name, setName] = useState("");
  const [bests, setBests] = useState<ReturnType<typeof localBests>>([]);
  const [note, setNote] = useState("");
  const [xp, setXp] = useState<XpState>({ xp: 0, level: 1 });
  const [yogaBadges, setYogaBadges] = useState<string[]>([]);
  const [paths, setPaths] = useState<ReturnType<typeof loadHousePathRows>>([]);
  const [dreamBadges, setDreamBadges] = useState<string[]>([]);
  const [tonight, setTonight] = useState({ evening: false, morning: false, streak: 0 });

  useEffect(() => {
    setBests(localBests());
    setYogaBadges(loadYogaBadges());
    setPaths(loadHousePathRows());
    setDreamBadges(loadDreamBadges());
    const nights = loadNights();
    const row = nights.find((n) => n.day === dayKey());
    setTonight({
      evening: Boolean(row?.evening),
      morning: Boolean(row?.line),
      streak: nightStreak(nights),
    });
    loadXp().then((state) => {
      setXp({ xp: state.xp, level: state.level });
    });
  }, []);

  return (
    <StudioShell title="You" hero="/house/lum-hero-house.jpg">
      <p className="mb-6 max-w-xl text-soft">
        Your level, scores and sign-in. Lessons and practice earn XP, and every 100 XP is a new level.
      </p>
      <LightLadder xp={xp.xp} level={xp.level} />
      <div className="my-6 rounded-3xl border border-line bg-white p-6">
        <p className="text-sm font-semibold text-iris">
          Dream log
        </p>
        <p className="mt-2 text-sm text-ink">
          Tonight’s intention: {tonight.evening ? "saved" : "to do"}. This morning’s notes:{" "}
          {tonight.morning ? "saved" : "to do"}. Streak: {tonight.streak} {tonight.streak === 1 ? "night" : "nights"}.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/dreams"
            className="inline-flex rounded-[10px] border border-edge px-3 py-1.5 text-sm hover:border-iris"
          >
            Open Dreams
          </Link>
        </div>
      </div>
      {paths.length > 0 && (
        <div className="my-6 rounded-3xl border border-line bg-white p-6">
          <p className="text-sm font-semibold text-iris">
            Your courses
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {paths.map((p) => (
              <li key={p.id} className="flex justify-between gap-4">
                <Link href={p.href} className="text-iris">
                  {p.title}
                </Link>
                <span className="text-soft">
                  {p.passed} of {p.total} chapters
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="my-6 rounded-3xl border border-line bg-white p-6">
        <p className="text-sm font-semibold text-iris">
          How to earn XP
        </p>
        <ul className="mt-4 space-y-1 text-sm text-soft">
          {XP_RULES.map((rule) => (
            <li key={rule.when}>
              <span className="text-ink">{rule.amount} XP</span>: {rule.when}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <AuthPanel />
        <div className="space-y-4 rounded-3xl border border-line bg-white p-6">
          <h2 className="text-xl font-medium">Display name</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="What to call you"
            className="w-full rounded-xl border border-edge bg-paper px-3 py-2"
          />
          <button
            className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
            onClick={async () => {
              const r = await saveDisplayName(name);
              setNote(r.error || "Name saved.");
            }}
          >
            Save name
          </button>
          <h2 className="pt-4 text-xl font-medium">Your best scores</h2>
          {bests.length === 0 ? (
            <p className="text-soft">Play a drill and your scores will show here.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {bests.map((b) => (
                <li key={b.game}>
                  {gameLabel(b.game)}: {formatBest(b)}
                </li>
              ))}
            </ul>
          )}
          {dreamBadges.length > 0 && (
            <div className="pt-2">
              <p className="text-sm font-semibold text-iris">
                Dream badges
              </p>
              <ul className="mt-2 space-y-1 text-sm text-soft">
                {DREAM_BADGES.filter((b) => dreamBadges.includes(b.id)).map((b) => (
                  <li key={b.id}>{b.name}</li>
                ))}
              </ul>
            </div>
          )}
          {yogaBadges.length > 0 && (
            <div className="pt-2">
              <p className="text-sm font-semibold text-iris">
                Yoga badges
              </p>
              <ul className="mt-2 space-y-1 text-sm text-soft">
                {YOGA_BADGES.filter((b) => yogaBadges.includes(b.id)).map((b) => (
                  <li key={b.id}>{b.name}</li>
                ))}
              </ul>
            </div>
          )}
          <button
            className="rounded-[10px] border border-edge px-5 py-2 text-sm hover:border-ink"
            onClick={async () => {
              const r = await publishLocalBests();
              const next = await loadXp();
              setXp({ xp: next.xp, level: next.level });
              setNote(r.error || `Posted ${r.n} scores to the scoreboard.`);
            }}
          >
            Post to the scoreboard
          </button>
          {note && <p className="text-sm text-ink">{note}</p>}
        </div>
      </div>
    </StudioShell>
  );
}

function formatBest(b: { game: string; score: number; unit: string }) {
  if (b.game === "yoga-hold") return formatHold(b.score);
  if (b.unit === "nights" && b.score === 1) return "1 night";
  return `${b.score} ${b.unit}`;
}
