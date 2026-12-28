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
    <StudioShell title="You" hero="/house/lum-aether-house.jpg">
      <p className="mb-6 max-w-xl text-[#b7b0a6]">
        This is the profile. Sign in once. The degree of light is how far the
        house thinks you have walked — 100 XP a degree, Ember through Crown.
        Not a prize race. Not a rank over other people.
      </p>
      <LightLadder xp={xp.xp} level={xp.level} />
      <div className="my-6 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
          Tonight
        </p>
        <p className="mt-2 text-sm text-[#eee9e1]">
          Evening sentence: {tonight.evening ? "set" : "not set"}. Morning line:{" "}
          {tonight.morning ? "written" : "not written"}. Streak: {tonight.streak}.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/tonight"
            className="inline-flex rounded-full bg-[#8b85d1] px-3 py-1.5 text-sm text-white"
          >
            Tonight
          </Link>
          <Link
            href="/dreams"
            className="inline-flex rounded-full border border-[#524e48] px-3 py-1.5 text-sm hover:border-[#8b85d1]"
          >
            Open Dreams
          </Link>
        </div>
      </div>
      {paths.length > 0 && (
        <div className="my-6 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
            Knowledge paths
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {paths.map((p) => (
              <li key={p.id} className="flex justify-between gap-4">
                <Link href={p.href} className="text-[#b4aee0]">
                  {p.title}
                </Link>
                <span className="text-[#b7b0a6]">
                  {p.passed} / {p.total} gates
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="my-6 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
          How light is earned
        </p>
        <ul className="mt-4 space-y-1 text-sm text-[#b7b0a6]">
          {XP_RULES.map((rule) => (
            <li key={rule.when}>
              <span className="text-[#eee9e1]">{rule.amount} XP</span> — {rule.when}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <Link href="/psychic" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Psychic path
          </Link>
          <Link href="/mediumship" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Mediumship
          </Link>
          <Link href="/primer" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Primer
          </Link>
          <Link href="/puzzles" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Puzzles
          </Link>
          <Link href="/persuasion" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Conversation
          </Link>
          <Link href="/tonight" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Tonight
          </Link>
          <Link href="/attention" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Attention
          </Link>
          <Link href="/loci" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Palace
          </Link>
          <Link href="/law" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Law
          </Link>
          <Link href="/yoga" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Yoga holds
          </Link>
          <Link href="/christos" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Christos
          </Link>
          <Link href="/dreams" className="rounded-full border border-[#524e48] px-3 py-1.5 hover:border-[#8b85d1]">
            Dreams
          </Link>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <AuthPanel />
        <div className="space-y-4 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
          <h2 className="text-xl font-medium">Display name</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="What to call you"
            className="w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
          />
          <button
            className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
            onClick={async () => {
              const r = await saveDisplayName(name);
              setNote(r.error || "Name saved.");
            }}
          >
            Save name
          </button>
          <h2 className="pt-4 text-xl font-medium">On this device</h2>
          {bests.length === 0 ? (
            <p className="text-[#b7b0a6]">Play a drill, then publish.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {bests.map((b) => (
                <li key={b.game}>
                  {gameLabel(b.game)} — {formatBest(b)}
                </li>
              ))}
            </ul>
          )}
          {dreamBadges.length > 0 && (
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                Dream badges
              </p>
              <ul className="mt-2 space-y-1 text-sm text-[#b7b0a6]">
                {DREAM_BADGES.filter((b) => dreamBadges.includes(b.id)).map((b) => (
                  <li key={b.id}>{b.name}</li>
                ))}
              </ul>
            </div>
          )}
          {yogaBadges.length > 0 && (
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                Yoga badges
              </p>
              <ul className="mt-2 space-y-1 text-sm text-[#b7b0a6]">
                {YOGA_BADGES.filter((b) => yogaBadges.includes(b.id)).map((b) => (
                  <li key={b.id}>{b.name}</li>
                ))}
              </ul>
            </div>
          )}
          <button
            className="rounded-full border border-[#524e48] px-5 py-2 text-sm hover:border-[#6d675f]"
            onClick={async () => {
              const r = await publishLocalBests();
              const next = await loadXp();
              setXp({ xp: next.xp, level: next.level });
              setNote(r.error || `Posted ${r.n} scores to the house board.`);
            }}
          >
            Post to the house board
          </button>
          {note && <p className="text-sm text-[#eee9e1]">{note}</p>}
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
