"use client";

import { ScreenTitle } from "./ui/controls";
import { useAppContext, useDerivedStats } from "@/lib/store";
import { bandFor, BOLT_BANDS, CO2_BANDS, HOLD_BANDS, WEEKLY_MIN_BANDS } from "@/lib/benchmarks";
import { formatClock, formatDuration } from "@/lib/utils";
import { Medal } from "lucide-react";

export default function Records() {
  const ctx = useAppContext();
  const stats = useDerivedStats();
  const best5 = ctx.holdSessions.filter((s) => s.targetHolds === 5).reduce((m, s) => Math.max(m, s.totalDurationSeconds), 0);
  const best10 = ctx.holdSessions.filter((s) => s.targetHolds === 10).reduce((m, s) => Math.max(m, s.totalDurationSeconds), 0);
  const longestSession = Math.max(
    0,
    ...ctx.rhythmicSessions.map((s) => s.durationSeconds),
    ...ctx.practiceLog.map((s) => s.durationSeconds)
  );
  const lowestRate = ctx.breathRateScores.reduce(
    (m, s) => (m === 0 ? s.bpm : Math.min(m, s.bpm)),
    0
  );

  const board = [
    { metric: "BOLT", you: stats.bestBolt, display: `${stats.bestBolt.toFixed(1)}s`, band: bandFor(stats.bestBolt, BOLT_BANDS) },
    { metric: "Long breath out", you: stats.bestCo2, display: `${stats.bestCo2.toFixed(1)}s`, band: bandFor(stats.bestCo2, CO2_BANDS) },
    { metric: "Longest hold", you: stats.bestHold, display: formatClock(stats.bestHold), band: bandFor(stats.bestHold, HOLD_BANDS) },
    { metric: "This week", you: stats.weekSeconds / 60, display: formatDuration(stats.weekSeconds), band: bandFor(stats.weekSeconds / 60, WEEKLY_MIN_BANDS) },
  ].sort((a, b) => b.band.rank - a.band.rank);

  const holdRanks = [...ctx.holdRecords].sort((a, b) => b.durationSeconds - a.durationSeconds).slice(0, 8);
  const boltRanks = [...ctx.boltScores].sort((a, b) => b.durationSeconds - a.durationSeconds).slice(0, 8);

  return (
    <div>
      <ScreenTitle title="Your bests">Your best result in each test, and how far along it puts you.</ScreenTitle>

      <div className="p-6 rounded-3xl bg-iris-soft border border-line mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Medal className="w-5 h-5 text-rust" />
          <h3 className="text-sm font-bold text-iris">Where you are</h3>
        </div>
        <div className="space-y-3">
          {board.map((row, i) => (
            <div key={row.metric} className="flex items-center justify-between bg-paper rounded-2xl px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="text-rust w-6">{i + 1}</span>
                <div>
                  <p className="font-medium">{row.metric}</p>
                  <p className="text-sm text-soft">{row.band.label}</p>
                </div>
              </div>
              <span className="text-lg">{row.display}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <PR label="Longest session" value={formatDuration(longestSession)} />
        <PR label="Best set of 5 holds" value={formatClock(best5)} />
        <PR label="Best set of 10 holds" value={formatClock(best10)} />
        <PR label="Slowest breath rate" value={lowestRate ? `${lowestRate} a minute` : "—"} />
        <PR label="Total practice" value={formatDuration(stats.totalPracticeSeconds)} />
        <PR label="Level" value={`${stats.level} (${stats.xp} XP)`} />
      </div>

      <div className="grid md:grid-cols-2 gap-6 pb-20">
        <RankList title="Longest holds" rows={holdRanks.map((h) => ({ id: h.id, label: new Date(h.date).toLocaleDateString(), value: formatClock(h.durationSeconds) }))} />
        <RankList title="Best BOLT scores" rows={boltRanks.map((h) => ({ id: h.id, label: new Date(h.date).toLocaleDateString(), value: `${h.durationSeconds.toFixed(1)}s` }))} />
      </div>
    </div>
  );
}

function PR({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-5 rounded-3xl bg-white border border-line">
      <p className="text-sm text-soft font-bold">{label}</p>
      <p className="text-2xl font-medium mt-2">{value}</p>
    </div>
  );
}

function RankList({ title, rows }: { title: string; rows: { id: string; label: string; value: string }[] }) {
  return (
    <div className="p-6 rounded-3xl bg-white border border-line">
      <h3 className="text-sm font-bold text-soft mb-4">{title}</h3>
      {rows.length === 0 && <p className="text-sm text-soft">Nothing here yet.</p>}
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={r.id} className="flex justify-between text-sm bg-sand rounded-xl px-3 py-2">
            <span className="text-body">
              {i + 1}. {r.label}
            </span>
            <span className="text-iris">{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
