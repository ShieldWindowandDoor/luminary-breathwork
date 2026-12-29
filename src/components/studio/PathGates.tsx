"use client";

import { useEffect, useMemo, useState } from "react";
import type { Chapter } from "@/lib/path/types";
import { isOpen, loadPath, savePath, scoreGate } from "@/lib/path/progress";
import { grantXp } from "@/lib/xp";

export default function PathGates({
  pathId,
  chapters,
}: {
  pathId: string;
  chapters: Chapter[];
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
        <p className="px-1 text-sm font-semibold text-iris">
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
                  ? "border-iris bg-iris text-white"
                  : open
                    ? "border-line bg-white"
                    : "cursor-not-allowed border-line bg-paper text-soft"
              }`}
            >
              <span className="text-[10px]">
                {done ? "passed" : open ? `${c.minutes} min` : "locked"} · {i + 1}
              </span>
              <div>{c.title}</div>
            </button>
          );
        })}
      </aside>
      <section className="space-y-6">
        {chapter && unlocked ? (
          <>
            <article className="space-y-4 rounded-3xl border border-line bg-white p-6 md:p-8">
              <p className="text-sm font-semibold text-iris">
                {chapter.minutes} min
              </p>
              <h2 className="text-3xl font-medium text-ink">{chapter.title}</h2>
              {chapter.lesson.map((p) => (
                <p key={p.slice(0, 48)} className="text-base leading-7 text-ink">
                  {p}
                </p>
              ))}
            </article>
            <article className="space-y-4 rounded-3xl border border-line bg-white p-6">
              <h3 className="text-xl font-medium">Quick quiz</h3>
              <p className="text-sm text-soft">{chapter.quiz.length} questions on what you just read.</p>
              {chapter.quiz.map((q) => (
                <fieldset key={q.id} className="space-y-2">
                  <legend className="font-medium">{q.prompt}</legend>
                  {q.choices.map((c, i) => (
                    <label key={c} className="flex gap-2 text-sm text-soft">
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
                      setResult(`Passed at ${pct}%. You have finished every chapter.`);
                    }
                    await grantXp(`${pathId}:${chapter.id}`, 25);
                  } else {
                    setResult(`${pct}%. You need ${chapter.passScore}% to pass. Read it again and have another go.`);
                  }
                }}
                className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
              >
                Check my answers
              </button>
              {result && <p className="text-ink">{result}</p>}
            </article>
          </>
        ) : (
          <p className="text-soft">Pass the chapter before this one to open it.</p>
        )}
      </section>
    </div>
  );
}
