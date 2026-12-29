"use client";

import { useEffect, useMemo, useState } from "react";
import type { Chapter } from "@/lib/path/types";
import { isOpen, loadPath, savePath, scoreGate } from "@/lib/path/progress";
import { grantXp } from "@/lib/xp";

export default function PathGates({
  pathId,
  chapters,
  disclaimer,
}: {
  pathId: string;
  chapters: Chapter[];
  disclaimer?: string;
}) {
  const [tick, setTick] = useState(0);
  const progress = useMemo(() => {
    void tick;
    return loadPath(pathId);
  }, [tick, pathId]);
  const [active, setActive] = useState(chapters[0]?.id || "");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState("");

  useEffect(() => {
    const p = loadPath(pathId);
    const next = chapters.find(
      (c) => isOpen(c.id, p.passed, chapters) && !p.passed.includes(c.id),
    );
    if (next) setActive(next.id);
  }, [pathId, chapters]);

  const chapter = chapters.find((c) => c.id === active) ?? chapters[0];
  const passed = new Set(progress.passed.filter((id) => chapters.some((c) => c.id === id)));
  const unlocked = chapter ? isOpen(chapter.id, progress.passed, chapters) : false;

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <aside className="space-y-2">
        <p className="px-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
          {passed.size} / {chapters.length} passed
        </p>
        {chapters.map((c, i) => {
          const open = isOpen(c.id, progress.passed, chapters);
          const done = passed.has(c.id);
          return (
            <button
              key={c.id}
              disabled={!open}
              onClick={() => {
                setActive(c.id);
                setAnswers({});
                setResult("");
              }}
              className={`w-full rounded-2xl border px-3 py-3 text-left text-sm ${
                c.id === active
                  ? "border-[#8b85d1] bg-[#8b85d1] text-white"
                  : open
                    ? "border-[#524e48] bg-[#3a3733]"
                    : "cursor-not-allowed border-[#524e48] bg-[#2c2a27] text-[#b7b0a6]"
              }`}
            >
              <span className="text-[10px] uppercase tracking-widest">
                {done ? "passed" : open ? `${c.minutes} min` : "locked"} · {i + 1}
              </span>
              <div>{c.title}</div>
            </button>
          );
        })}
      </aside>
      <section className="space-y-6">
        {disclaimer ? (
          <p className="text-xs leading-relaxed text-[#8a847c]">{disclaimer}</p>
        ) : null}
        {chapter && unlocked ? (
          <>
            <article className="space-y-4 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                {chapter.minutes} min
              </p>
              <h2 className="text-3xl font-medium text-[#eee9e1]">{chapter.title}</h2>
              {chapter.lesson.map((p) => (
                <p key={p.slice(0, 48)} className="text-base leading-7 text-[#eee9e1]">
                  {p}
                </p>
              ))}
            </article>
            <article className="space-y-4 rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
              <h3 className="text-xl font-medium">Check</h3>
              <p className="text-sm text-[#b7b0a6]">{chapter.quiz.length} questions on what you just read.</p>
              {chapter.quiz.map((q) => (
                <fieldset key={q.id} className="space-y-2">
                  <legend className="font-medium">{q.prompt}</legend>
                  {q.choices.map((c, i) => (
                    <label key={c} className="flex gap-2 text-sm text-[#b7b0a6]">
                      <input
                        type="radio"
                        name={`${chapter.id}-${q.id}`}
                        checked={answers[q.id] === i}
                        onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                      />
                      {c}
                    </label>
                  ))}
                </fieldset>
              ))}
              <button
                onClick={async () => {
                  const pct = scoreGate(answers, chapter);
                  if (pct >= chapter.passScore) {
                    const next = { passed: [...new Set([...progress.passed, chapter.id])] };
                    savePath(pathId, next);
                    setTick((n) => n + 1);
                    const i = chapters.findIndex((c) => c.id === chapter.id);
                    const following = chapters[i + 1];
                    if (following) {
                      setActive(following.id);
                      setAnswers({});
                      setResult(`Passed at ${pct}%. ${following.title} is open.`);
                    } else {
                      setResult(`Passed at ${pct}%. The path is complete. Keep the practice.`);
                    }
                    await grantXp(`${pathId}:${chapter.id}`, 25);
                  } else {
                    setResult(`${pct}% — need ${chapter.passScore}%. Read again, then retry.`);
                  }
                }}
                className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
              >
                Submit gate
              </button>
              {result && <p className="text-[#eee9e1]">{result}</p>}
            </article>
          </>
        ) : (
          <p className="text-[#b7b0a6]">Pass the previous gate to open this chapter.</p>
        )}
      </section>
    </div>
  );
}
