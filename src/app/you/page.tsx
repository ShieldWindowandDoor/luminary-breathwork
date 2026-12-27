"use client";

import { useEffect, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import AuthPanel from "@/components/AuthPanel";
import { gameLabel, localBests, publishLocalBests, saveDisplayName } from "@/lib/house";
import { loadXp, xpIntoLevel, XP_PER_LEVEL, type XpState } from "@/lib/xp";
import { XP_RULES } from "@/lib/xp-catalog";

export default function YouPage() {
  const [name, setName] = useState("");
  const [bests, setBests] = useState<ReturnType<typeof localBests>>([]);
  const [note, setNote] = useState("");
  const [xp, setXp] = useState<XpState>({ xp: 0, level: 1 });

  useEffect(() => {
    setBests(localBests());
    loadXp().then((state) => {
      setXp({ xp: state.xp, level: state.level });
    });
  }, []);

  const into = xpIntoLevel(xp.xp);

  return (
    <StudioShell title="You" hero="/house/lum-aether-house.jpg">
      <p className="mb-6 max-w-xl text-[#b7b0a6]">
        One login for the house. Every room writes the same XP ledger. Levels
        are 100 XP each. More earn paths come as the rooms grow.
      </p>
      <div className="mb-6 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
          Experience
        </p>
        <h2 className="mt-2 text-2xl font-medium">
          Level {xp.level}
          <span className="ml-3 text-base font-normal text-[#b7b0a6]">{xp.xp} XP</span>
        </h2>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#2c2a27]">
          <div
            className="h-full rounded-full bg-[#8b85d1]"
            style={{ width: `${Math.min(100, (into / XP_PER_LEVEL) * 100)}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-[#b7b0a6]">
          {XP_PER_LEVEL - into} XP to level {xp.level + 1}.
        </p>
        <ul className="mt-4 space-y-1 text-sm text-[#b7b0a6]">
          {XP_RULES.map((rule) => (
            <li key={rule.when}>
              <span className="text-[#eee9e1]">{rule.amount} XP</span> — {rule.when}
            </li>
          ))}
        </ul>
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
                  {gameLabel(b.game)} — {b.score} {b.unit}
                </li>
              ))}
            </ul>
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
