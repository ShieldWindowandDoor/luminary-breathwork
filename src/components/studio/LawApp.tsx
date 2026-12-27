"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BRANCHES, type LawBranchId } from "@/lib/law/branches";
import { MODULES, modulesFor } from "@/lib/law/curriculum";
import {
  branchUnlocked,
  isUnlocked,
  loadProgress,
  passedInBranch,
  saveProgress,
  scoreQuiz,
} from "@/lib/law/progress";
import { grantXp } from "@/lib/xp";

const dusk = {
  card: "rounded-3xl border border-[#524e48] bg-[#3a3733] p-6",
  mute: "text-[#b7b0a6]",
  pill: "rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white",
  ghost: "rounded-full border border-[#524e48] px-5 py-2 text-sm hover:border-[#6d675f]",
};

export default function LawApp({
  branch,
  deskOnly = false,
}: {
  branch?: LawBranchId;
  deskOnly?: boolean;
}) {
  const startBranch: LawBranchId | undefined = deskOnly ? "trusts" : branch;
  const [tick, setTick] = useState(0);
  const progress = useMemo(() => {
    void tick;
    return loadProgress();
  }, [tick]);
  const list = startBranch ? modulesFor(startBranch) : [];
  const [active, setActive] = useState(list[0]?.id || MODULES[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string | null>(null);
  const [doc, setDoc] = useState("");
  const [review, setReview] = useState("");
  const [oral, setOral] = useState("");
  const [oralOut, setOralOut] = useState("");
  const [busy, setBusy] = useState(false);

  const passedSet = new Set(progress.passed);
  const persist = (next: ReturnType<typeof loadProgress>) => {
    saveProgress(next);
    setTick((n) => n + 1);
  };

  if (!startBranch) {
    return (
      <div>
        <p className={`mb-6 max-w-2xl ${dusk.mute}`}>
          True law, in this house, means sources you can cite and duties a
          court would recognize — not a secret status. Equity is not the same
          as trust law: trusts are equity’s most famous child. Pass Foundations
          first, then open a branch. Not legal advice.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {BRANCHES.map((b) => {
            const open = branchUnlocked(b.id, progress.passed);
            const n = passedInBranch(b.id, progress.passed);
            const total = modulesFor(b.id).length;
            return (
              <Link
                key={b.id}
                href={open ? `/law/${b.id}` : "/law/foundations"}
                className={`block rounded-2xl border p-5 ${
                  open
                    ? "border-[#524e48] bg-[#3a3733] hover:border-[#6d675f]"
                    : "border-[#524e48] bg-[#2c2a27] opacity-70"
                }`}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                  {open ? `${n} / ${total} passed` : "Locked · finish Foundations"}
                </p>
                <h2 className="mt-2 text-2xl font-medium">{b.title}</h2>
                <p className={`mt-2 text-sm leading-relaxed ${dusk.mute}`}>{b.blurb}</p>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  const mod = list.find((m) => m.id === active) ?? list[0];
  const unlocked = isUnlocked(mod.id, progress.passed, list);
  const deskOpen = passedSet.has("trust-funding") && startBranch === "trusts";

  const submitGate = async () => {
    const { pct } = scoreQuiz(answers, mod.id);
    if (pct >= mod.passScore) {
      const passed = Array.from(new Set([...progress.passed, mod.id]));
      persist({ ...progress, passed });
      setResult(`Passed at ${pct}%. Next section is open.`);
      await grantXp(`law:${mod.id}`, 25);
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
        <Link href="/law" className={`mb-3 inline-block text-sm ${dusk.mute}`}>
          All branches
        </Link>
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
                  ? "border-[#8b85d1] bg-[#8b85d1] text-white"
                  : open
                    ? "border-[#524e48] bg-[#3a3733]"
                    : "cursor-not-allowed border-[#524e48] bg-[#2c2a27] text-[#b7b0a6]"
              }`}
            >
              <span className="text-[10px] uppercase tracking-widest">
                {done ? "passed" : open ? m.branch : "locked"} · {i + 1}
              </span>
              <div>{m.title}</div>
            </button>
          );
        })}
      </aside>

      <section className="space-y-8">
        <p className="rounded-2xl border border-[#8a6230] bg-[#3a3733] px-4 py-3 text-sm text-[#eee9e1]">
          Not legal advice. Gates measure study. The desk reviews drafts as
          literacy, not as a lawyer or a filing machine.
        </p>

        {unlocked ? (
          <>
            <article className={`space-y-3 ${dusk.card}`}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                {mod.branch} · {mod.minutes} min
              </p>
              <h2 className="text-3xl font-medium">{mod.title}</h2>
              {mod.lesson.map((p) => (
                <p key={p.slice(0, 40)} className={`leading-relaxed ${dusk.mute}`}>
                  {p}
                </p>
              ))}
            </article>

            <article className={`space-y-4 ${dusk.card}`}>
              <h3 className="text-xl font-medium">Gate</h3>
              {mod.quiz.map((q) => (
                <fieldset key={q.id} className="space-y-2">
                  <legend className="font-medium">{q.prompt}</legend>
                  {q.choices.map((c, i) => (
                    <label key={c} className={`flex gap-2 text-sm ${dusk.mute}`}>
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
              <button onClick={submitGate} className={dusk.pill}>
                Submit gate
              </button>
              {result && <p className="text-[#eee9e1]">{result}</p>}
            </article>

            <article className={`space-y-3 ${dusk.card}`}>
              <h3 className="text-xl font-medium">Oral check (optional AI)</h3>
              <textarea
                value={oral}
                onChange={(e) => setOral(e.target.value)}
                rows={4}
                className="w-full rounded-xl border border-[#524e48] bg-[#2c2a27] p-3 text-sm"
                placeholder="Explain this section in your own words."
              />
              <button
                disabled={busy || !oral.trim()}
                onClick={() => ask("exam")}
                className={dusk.ghost}
              >
                Ask the tutor
              </button>
              {oralOut && <pre className={`whitespace-pre-wrap text-sm ${dusk.mute}`}>{oralOut}</pre>}
            </article>
          </>
        ) : (
          <p className={dusk.mute}>Pass the previous gate to open this section.</p>
        )}

        {deskOpen && (
          <article className={`space-y-3 ${dusk.card}`}>
            <h3 className="text-xl font-medium">Document desk</h3>
            <p className={`text-sm ${dusk.mute}`}>
              Paste a draft you are studying. Do not paste a scheme to deceive a
              court or hide assets. Reviews stay on this device in a short log.
            </p>
            <textarea
              value={doc}
              onChange={(e) => setDoc(e.target.value)}
              rows={10}
              className="w-full rounded-xl border border-[#524e48] bg-[#2c2a27] p-3 font-mono text-sm"
            />
            <button
              disabled={busy || doc.trim().length < 20}
              onClick={() => ask("review")}
              className={dusk.pill}
            >
              Review draft
            </button>
            {review && <pre className={`whitespace-pre-wrap text-sm ${dusk.mute}`}>{review}</pre>}
          </article>
        )}
      </section>
    </div>
  );
}
