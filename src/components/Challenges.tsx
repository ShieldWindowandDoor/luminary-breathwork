"use client";

import { ScreenTitle } from "./ui/controls";
import { Timer, Wind, Library, Flame } from "lucide-react";
import { useAppContext, useDerivedStats } from "@/lib/store";
import { formatClock, weekKey } from "@/lib/utils";

const ROTATION = [
  { id: "minutes", title: "60 minutes", detail: "Breathe for 60 minutes in total this week.", goal: 60, unit: "min" },
  { id: "holds", title: "Eight breath holds", detail: "Do 8 breath holds this week, any length.", goal: 8, unit: "holds" },
  { id: "streak", title: "Five days", detail: "Practice on 5 different days.", goal: 5, unit: "days" },
  { id: "library", title: "Three techniques", detail: "Do 3 sessions from Exercises or Make your own.", goal: 3, unit: "sessions" },
];

export default function Challenges() {
  const ctx = useAppContext();
  const stats = useDerivedStats();
  const key = weekKey();
  const rotation = ROTATION[Number(key.replace(/\D/g, "")) % ROTATION.length];
  const claimedKey = `${key}-${rotation.id}`;
  const claimed = !!ctx.weeklyChallengeClaimed[claimedKey];

  const weekHoldRecords = ctx.holdRecords.filter((h) => weekKey(new Date(h.date)) === key);
  const weekHolds = weekHoldRecords.length;
  const weekDays = new Set(
    [...ctx.practiceLog, ...ctx.rhythmicSessions, ...ctx.holdRecords]
      .filter((s) => weekKey(new Date(s.date)) === key)
      .map((s) => s.date.slice(0, 10))
  ).size;
  const weekLibrary = ctx.practiceLog.filter(
    (s) => weekKey(new Date(s.date)) === key && (s.kind === "library" || s.kind === "builder")
  ).length;
  const progress =
    rotation.id === "minutes"
      ? stats.weekSeconds / 60
      : rotation.id === "holds"
        ? weekHolds
        : rotation.id === "streak"
          ? weekDays
          : weekLibrary;
  const pct = Math.min(100, Math.round((progress / rotation.goal) * 100));
  const complete = progress >= rotation.goal;

  const startAction = () => {
    if (rotation.id === "holds") ctx.openHoldSession(8);
    else if (rotation.id === "minutes" || rotation.id === "streak") ctx.setActiveTab("rhythmic");
    else ctx.setActiveTab("library");
  };

  return (
    <div>
      <ScreenTitle title="This week">A new goal every Monday.</ScreenTitle>

      <div className="p-6 rounded-3xl bg-white border border-line mb-8">
        <p className="text-sm text-rust font-bold mb-2">This week</p>
        <h3 className="text-2xl font-medium mb-2">{rotation.title}</h3>
        <p className="text-sm text-body mb-6">{rotation.detail}</p>
        <div className="h-2 bg-sand rounded-full overflow-hidden mb-3 border border-line">
          <div className="h-full bg-gold text-ink" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-sm text-rust mb-6">
          {Math.round(progress)} / {rotation.goal} {rotation.unit}
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={startAction}
            className="px-6 py-3 rounded-[10px] bg-iris text-white font-bold"
          >
            {rotation.id === "holds"
              ? "Start holds"
              : rotation.id === "library"
                ? "Open exercises"
                : "Start rhythm"}
          </button>
          <button
            disabled={!complete || claimed}
            onClick={() => ctx.claimWeeklyChallenge(claimedKey)}
            className="px-6 py-3 rounded-[10px] bg-gold text-ink font-bold disabled:opacity-40"
          >
            {claimed ? "Claimed" : complete ? "Claim your trophy" : "Keep going"}
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        <QuickStart
          icon={Timer}
          title="Breath holds"
          detail="Every hold counts, even if you stop the set early."
          onClick={() => ctx.openHoldSession(rotation.id === "holds" ? 8 : 0)}
        />
        <QuickStart
          icon={Wind}
          title="Rhythm"
          detail="Adds to your minutes for the week."
          onClick={() => ctx.setActiveTab("rhythmic")}
        />
        <QuickStart
          icon={Library}
          title="Exercises"
          detail="Pick any technique."
          onClick={() => ctx.setActiveTab("library")}
        />
        <QuickStart
          icon={Flame}
          title="Holds this week"
          detail={`${weekHolds} saved`}
          onClick={() => ctx.openHoldSession(8)}
        />
      </div>

      <div className="p-6 rounded-3xl bg-white border border-line mb-8">
        <h3 className="text-sm font-bold text-body mb-4">
          This week’s holds
        </h3>
        {weekHoldRecords.length === 0 ? (
          <p className="text-sm text-soft">
            None yet this week.
          </p>
        ) : (
          <div className="space-y-2">
            {weekHoldRecords.slice(0, 12).map((h, i) => (
              <div key={h.id} className="flex justify-between bg-sand rounded-xl px-4 py-3">
                <span className="text-sm text-body">
                  Hold {weekHoldRecords.length - i} ·{" "}
                  {new Date(h.date).toLocaleString(undefined, {
                    weekday: "short",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </span>
                <span className="text-iris">{formatClock(h.durationSeconds)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4 pb-16">
        {ROTATION.map((c) => (
          <div
            key={c.id}
            className={`p-5 rounded-2xl border ${
              c.id === rotation.id ? "border-line bg-white" : "border-line bg-paper"
            }`}
          >
            <p className="font-medium">{c.title}</p>
            <p className="text-sm text-soft mt-1">{c.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickStart({
  icon: Icon,
  title,
  detail,
  onClick,
}: {
  icon: typeof Timer;
  title: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-left p-5 rounded-2xl bg-white border border-line hover:border-iris hover:bg-iris-deep hover:text-ink transition-colors"
    >
      <Icon className="w-5 h-5 mb-2" />
      <p className="font-medium">{title}</p>
      <p className="text-sm text-body mt-1">{detail}</p>
    </button>
  );
}
