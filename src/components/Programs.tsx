"use client";

import { ScreenTitle } from "./ui/controls";
import { useState } from "react";
import { PROGRAMS, getProgram } from "@/lib/programs";
import { useAppContext } from "@/lib/store";
import { getExercise } from "@/lib/catalog";
import { ArrowLeft } from "lucide-react";

export default function Programs() {
  const ctx = useAppContext();
  const [active, setActive] = useState<string | null>(null);
  const program = active ? getProgram(active) : undefined;

  if (program) {
    const progress = ctx.programProgress[program.id]?.completedDays || [];
    return (
      <div>
        <button onClick={() => setActive(null)} className="flex items-center gap-2 text-body mb-6">
          <ArrowLeft className="w-4 h-4" /> All programs
        </button>
        <h2 className="text-3xl font-medium">{program.title}</h2>
        <p className="text-body mb-2">{program.subtitle}</p>
        <p className="text-sm text-iris mb-8">
          {progress.length} / {program.days} days
        </p>
        <div className="space-y-3 pb-20">
          {program.schedule.map((d) => {
            const ex = getExercise(d.exerciseId);
            const done = progress.includes(d.day);
            return (
              <div key={d.day} className="p-5 rounded-2xl bg-white border border-line">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <p className="text-sm text-soft">Day {d.day}</p>
                    <h3 className="text-lg font-medium">{d.title}</h3>
                    <p className="text-sm text-iris">{ex?.title} · {d.minutes} min</p>
                    <p className="text-sm text-body mt-2">{d.note}</p>
                  </div>
                  {done ? (
                    <span className="text-sm font-bold text-[#1f6b45]">Done</span>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => ctx.openLibraryExercise(d.exerciseId)}
                        className="px-3 py-2 rounded-[10px] bg-iris text-sm font-bold text-white"
                      >
                        Practice
                      </button>
                      <button
                        onClick={() => ctx.completeProgramDay(program.id, d.day)}
                        className="px-3 py-2 rounded-[10px] bg-sand text-sm font-bold"
                      >
                        Mark day
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <ScreenTitle title="Programs">A short session chosen for you each day.</ScreenTitle>
      <div className="grid md:grid-cols-2 gap-4 pb-16">
        {PROGRAMS.map((p) => {
          const done = ctx.programProgress[p.id]?.completedDays.length || 0;
          return (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className="text-left p-6 rounded-3xl bg-white border border-line overflow-hidden relative"
            >
              <p className="relative text-sm text-body">{p.focus} · {p.days} days</p>
              <h3 className="relative text-2xl font-medium mt-2">{p.title}</h3>
              <p className="relative text-sm text-body mt-2">{p.subtitle}</p>
              <p className="relative text-sm text-iris mt-4">{done} / {p.days} complete</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
