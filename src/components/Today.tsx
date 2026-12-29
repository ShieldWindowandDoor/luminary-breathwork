"use client";

import { useEffect, useState } from "react";
import { useAppContext, useDerivedStats } from "@/lib/store";
import { EXERCISE_CATALOG } from "@/lib/catalog";
import { PROGRAMS } from "@/lib/programs";
import { TROPHIES } from "@/lib/trophies";
import { formatClock, formatDuration } from "@/lib/utils";

const QUICK = [
  { tab: "rhythmic" as const, label: "Rhythm", detail: "Breathe in time with a circle" },
  { tab: "hold" as const, label: "Breath holds", detail: "Timed holds with rests between" },
  { tab: "library" as const, label: "Exercises", detail: "Every technique, by goal" },
  { tab: "tests" as const, label: "Tests", detail: "Measure where you are now" },
];

export default function Today() {
  const ctx = useAppContext();
  const stats = useDerivedStats();
  // Read the clock after loading, so the server and the phone agree on the first draw.
  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => setHour(new Date().getHours()), []);

  const greeting =
    hour === null
      ? "Hello"
      : hour < 12
        ? "Good morning"
        : hour < 18
          ? "Good afternoon"
          : "Good evening";
  const name = ctx.settings.displayName?.trim();
  const goal = Math.max(1, ctx.settings.dailyGoalMinutes * 60);
  const goalPct = Math.min(100, Math.round((stats.todaySeconds / goal) * 100));

  const pickId =
    hour === null
      ? "phys_sigh"
      : hour >= 20
        ? "pre_sleep_wave"
        : hour < 10
          ? "morning_charge"
          : "phys_sigh";
  const pick = EXERCISE_CATALOG.find((e) => e.id === pickId) ?? EXERCISE_CATALOG[0];

  const program =
    PROGRAMS.find((p) => {
      const done = ctx.programProgress[p.id]?.completedDays.length || 0;
      return done > 0 && done < p.days;
    }) || PROGRAMS[0];
  const programDone = ctx.programProgress[program.id]?.completedDays.length || 0;
  const trophies = TROPHIES.filter((t) => ctx.unlockedTrophies[t.id]).slice(-3);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl">
        {greeting}
        {name ? `, ${name}` : ""}
      </h2>

      <section className="grid overflow-hidden rounded-3xl bg-ink text-white md:grid-cols-[1.4fr_1fr]">
        <div className="p-6 md:p-8">
          <p className="font-semibold text-gold">
            {hour !== null && hour >= 20
              ? "A good one for tonight"
              : hour !== null && hour < 10
                ? "A good one for the morning"
                : "A good one for right now"}
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold">{pick.title}</h3>
          <p className="mt-3 text-[#e8dfcd]">{pick.description}</p>
          <button
            onClick={() => ctx.openLibraryExercise(pick.id)}
            className="mt-6 rounded-[10px] bg-gold px-6 py-3 font-semibold text-ink hover:bg-[#ffcf70]"
          >
            Start
          </button>
        </div>
        <div className="border-t border-[#4a4235] p-6 md:border-l md:border-t-0 md:p-8">
          <p className="font-semibold">Today</p>
          <p className="mt-2 font-display text-4xl font-semibold tabular-nums">
            {formatDuration(stats.todaySeconds)}
          </p>
          <p className="mt-1 text-[#e8dfcd]">of your {ctx.settings.dailyGoalMinutes} minute goal</p>
          <div
            className="mt-4 h-3 overflow-hidden rounded-full bg-[#4a4235]"
            role="progressbar"
            aria-valuenow={goalPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Daily goal"
          >
            <div className="h-full rounded-full bg-gold" style={{ width: `${goalPct}%` }} />
          </div>
        </div>
      </section>

      <dl className="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white py-4 text-center">
        <Stat label="Days in a row" value={`${stats.streak}`} />
        <Stat label="Best hold" value={formatClock(stats.bestHold)} />
        <Stat label="Level" value={`${stats.level}`} />
      </dl>

      <section className="grid gap-3 sm:grid-cols-2">
        {QUICK.map((q) => (
          <button
            key={q.tab}
            onClick={() => ctx.setActiveTab(q.tab)}
            className="rounded-2xl border border-line bg-white p-5 text-left hover:border-iris"
          >
            <span className="block text-lg font-semibold">{q.label}</span>
            <span className="mt-0.5 block text-body">{q.detail}</span>
          </button>
        ))}
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        <button
          onClick={() => ctx.setActiveTab("programs")}
          className="rounded-2xl bg-iris-soft p-5 text-left text-[#241f6b] hover:outline hover:outline-2 hover:outline-iris"
        >
          <span className="block font-semibold">
            {programDone > 0 ? "Carry on with your program" : "Try a program"}
          </span>
          <span className="mt-1 block font-display text-2xl font-semibold">{program.title}</span>
          <span className="mt-1 block">
            Day {Math.min(programDone + 1, program.days)} of {program.days}
          </span>
        </button>
        <button
          onClick={() => ctx.setActiveTab("trophies")}
          className="rounded-2xl bg-sand p-5 text-left hover:outline hover:outline-2 hover:outline-edge"
        >
          <span className="block font-semibold">Latest trophies</span>
          <span className="mt-1 block text-body">
            {trophies.length
              ? trophies.map((t) => t.title).join(", ")
              : "None yet. Your first finished session earns one."}
          </span>
        </button>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col-reverse px-2">
      <dt className="text-sm text-body">{label}</dt>
      <dd className="font-display text-2xl font-semibold tabular-nums">{value}</dd>
    </div>
  );
}
