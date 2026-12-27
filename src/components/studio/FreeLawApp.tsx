"use client";

import { useMemo, useState } from "react";
import { MODULES } from "@/lib/free-law/curriculum";
import {
  isUnlocked,
  loadProgress,
  saveProgress,
  scoreQuiz,
} from "@/lib/free-law/progress";

export default function FreeLawApp({ deskOnly = false }: { deskOnly?: boolean }) {
  const [tick, setTick] = useState(0);
  const progress = useMemo(() => {
    void tick;
    return loadProgress();
  }, [tick]);
  const [active, setActive] = useState(
    deskOnly ? "trust-parties" : MODULES[0].id
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string | null>(null);
  const [doc, setDoc] = useState("");
  const [review, setReview] = useState("");
  const [oral, setOral] = useState("");
  const [oralOut, setOralOut] = useState("");
  const [busy, setBusy] = useState(false);

  const list = deskOnly ? MODULES.filter((m) => m.track === "trust") : MODULES;
  const mod = list.find((m) => m.id === active) ?? list[0];
  const unlocked = isUnlocked(mod.id, progress.passed, list);
  const passedSet = new Set(progress.passed);
  const deskOpen = passedSet.has("trust-funding");

  const persist = (next: ReturnType<typeof loadProgress>) => {
    saveProgress(next);
    setTick((n) => n + 1);
  };

  const submitGate = () => {
    const { pct } = scoreQuiz(answers, mod.id);
    if (pct >= mod.passScore) {
      const passed = Array.from(new Set([...progress.passed, mod.id]));
      persist({ ...progress, passed });
      setResult(`Passed at ${pct}%. Next section is open.`);
    } else {
      setResult(`${pct}% — need ${mod.passScore}%. Read the lesson again, then retry.`);
    }
  };

  const ask = async (mode: "exam" | "review") => {
    setBusy(true);
    setOralOut("");
    if (mode === "review") setReview("");
    const res = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode,
        text: doc,
        question: oral,
        lesson: mod.lesson.join("\n"),
      }),
    });
    const data = (await res.json()) as { answer?: string };
    const answer = data.answer ?? "No reply.";
    if (mode === "review") {
      setReview(answer);
      persist({
        ...progress,
        reviews: [
          { at: new Date().toISOString(), title: "Document desk", summary: answer.slice(0, 240) },
          ...progress.reviews,
        ].slice(0, 20),
      });
    } else setOralOut(answer);
    setBusy(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <aside className="space-y-2">
        {list.map((m, i) => {
          const open = isUnlocked(m.id, progress.passed, list);
          const done = passedSet.has(m.id);
          return (
            <button
              key={m.id}
              disabled={!open}
              onClick={() => {
                setActive(m.id);
                setAnswers({});
                setResult(null);
                setOralOut("");
              }}
              className={`w-full rounded-2xl border px-3 py-3 text-left text-sm ${
                m.id === active
                  ? "border-indigo-400 bg-indigo-600 text-white"
                  : open
                    ? "border-slate-700 bg-slate-900"
                    : "cursor-not-allowed border-slate-800 bg-slate-900/40 text-slate-500"
              }`}
            >
              <span className="text-[10px] uppercase tracking-widest">
                {done ? "passed" : open ? m.track : "locked"} · {i + 1}
              </span>
              <div>{m.title}</div>
            </button>
          );
        })}
      </aside>

      <section className="space-y-8">
        <p className="rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          Not legal advice. Gates measure study. The desk reviews drafts as
          literacy, not as a lawyer or a filing machine.
        </p>

        {unlocked ? (
          <>
            <article className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-300">
                {mod.track} · {mod.minutes} min
              </p>
              <h2 className="text-3xl font-light">{mod.title}</h2>
              {mod.lesson.map((p) => (
                <p key={p.slice(0, 24)} className="leading-relaxed text-slate-200">
                  {p}
                </p>
              ))}
            </article>

            <article className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-light">Gate</h3>
              {mod.quiz.map((q) => (
                <fieldset key={q.id} className="space-y-2">
                  <legend className="font-medium">{q.prompt}</legend>
                  {q.choices.map((c, i) => (
                    <label key={c} className="flex gap-2 text-sm text-slate-300">
                      <input
                        type="radio"
                        name={q.id}
                        checked={answers[q.id] === i}
                        onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                      />
                      {c}
                    </label>
                  ))}
                </fieldset>
              ))}
              <button
                onClick={submitGate}
                className="rounded-full bg-indigo-500 px-5 py-2 text-sm font-bold uppercase tracking-wider"
              >
                Submit gate
              </button>
              {result && <p className="text-indigo-200">{result}</p>}
            </article>

            <article className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-light">Oral check (optional AI)</h3>
              <textarea
                value={oral}
                onChange={(e) => setOral(e.target.value)}
                rows={4}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm"
                placeholder="Explain this section in your own words."
              />
              <button
                disabled={busy || !oral.trim()}
                onClick={() => ask("exam")}
                className="rounded-full border border-indigo-400/50 px-5 py-2 text-sm"
              >
                Ask the tutor
              </button>
              {oralOut && <pre className="whitespace-pre-wrap text-sm text-slate-300">{oralOut}</pre>}
            </article>
          </>
        ) : (
          <p className="text-slate-400">Pass the previous gate to open this section.</p>
        )}

        {deskOpen && (
          <article className="space-y-3 rounded-3xl border border-indigo-400/40 bg-slate-900 p-6">
            <h3 className="text-xl font-light">Document desk</h3>
            <p className="text-sm text-slate-400">
              Paste a draft you are studying. Do not paste a scheme to deceive a
              court or hide assets. Reviews stay on this device in a short log.
            </p>
            <textarea
              value={doc}
              onChange={(e) => setDoc(e.target.value)}
              rows={10}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-sm"
            />
            <button
              disabled={busy || doc.trim().length < 20}
              onClick={() => ask("review")}
              className="rounded-full bg-indigo-500 px-5 py-2 text-sm font-bold uppercase tracking-wider"
            >
              Review draft
            </button>
            {review && <pre className="whitespace-pre-wrap text-sm text-slate-300">{review}</pre>}
          </article>
        )}
      </section>
    </div>
  );
}
