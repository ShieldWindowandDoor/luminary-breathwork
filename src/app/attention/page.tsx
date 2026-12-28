"use client";

import { useEffect, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import Link from "next/link";
import { ATTENTION_CHAPTERS } from "@/lib/attention/chapters";
import { ATTENTION_PROMPTS, promptsByKind, type AttentionPrompt } from "@/lib/attention/objects";
import { addAttention, loadAttention, type AttentionNote } from "@/lib/attention/log";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

export default function AttentionPage() {
  const [tab, setTab] = useState<"look" | "chapters" | "log">("look");

  return (
    <StudioShell title="Attention" hero="/house/lum-aether-meditation.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        One ordinary thing. Sixty seconds. Write what is there. The seat-only
        sit lives in{" "}
        <Link href="/meditation" className="text-[#b4aee0]">
          meditation
        </Link>
        . Hunches before you look live in{" "}
        <Link href="/psychic" className="text-[#b4aee0]">
          psychic
        </Link>
        .
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            ["look", "Look"],
            ["chapters", "Chapters"],
            ["log", "Log"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2 text-sm ${tab === id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "look" ? (
        <Look />
      ) : tab === "chapters" ? (
        <PathGates
          pathId="attention"
          chapters={ATTENTION_CHAPTERS}
          disclaimer="Looking at ordinary things. Not a vision school. Not surveillance. Not a medical scan. Do not use unwilling people as objects."
        />
      ) : (
        <Log />
      )}
    </StudioShell>
  );
}

function Look() {
  const [kind, setKind] = useState<AttentionPrompt["kind"] | "all">("look");
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [line, setLine] = useState("");
  const list = promptsByKind(kind);
  const prompt = list[i % list.length];

  const start = () => {
    setRunning(true);
    setLeft(60);
    const started = Date.now();
    const t = window.setInterval(() => {
      const remain = Math.max(0, 60 - Math.floor((Date.now() - started) / 1000));
      setLeft(remain);
      if (remain <= 0) {
        window.clearInterval(t);
        setRunning(false);
      }
    }, 200);
  };

  return (
    <div>
      <HowToPlay
        steps={[
          "Pick look, sound, or body. One object in reach, or one sound.",
          "Press a minute. Write five facts a stranger could check.",
          "No story, no diagnosis, no stranger on a train.",
        ]}
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {(["look", "sound", "body"] as const).map((id) => (
          <button
            key={id}
            onClick={() => {
              setKind(id);
              setI(0);
            }}
            className={`rounded-full px-4 py-2 text-sm capitalize ${
              kind === id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"
            }`}
          >
            {id}
          </button>
        ))}
      </div>
      <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8">
        <p className="text-[10px] uppercase tracking-widest text-[#b4aee0]">
          {prompt.title} · {i % list.length + 1} / {list.length}
        </p>
        <p className="mt-2 text-2xl font-light">{prompt.line}</p>
        <p className="mt-6 font-mono text-3xl">{running ? left : "1:00"}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          disabled={running}
          onClick={start}
          className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-40"
        >
          A minute
        </button>
        <button
          onClick={() => setI((n) => n + 1)}
          className="rounded-full border border-[#524e48] px-5 py-2 text-sm"
        >
          Next
        </button>
      </div>
      <textarea
        value={line}
        onChange={(e) => setLine(e.target.value)}
        rows={3}
        placeholder="Blue glaze, chip on the rim, warm, light on the left, heavy base."
        className="mt-6 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
      />
      <button
        onClick={() => {
          if (!line.trim()) return;
          addAttention(prompt.id, line.trim());
          setLine("");
          void grantXp(dailyPracticeSource("attention"), 8);
        }}
        className="mt-3 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
      >
        Save line
      </button>
    </div>
  );
}

function Log() {
  const [rows, setRows] = useState<AttentionNote[]>([]);
  useEffect(() => {
    setRows(loadAttention());
  }, []);
  return (
    <ul className="space-y-2">
      {rows.length === 0 && <p className="text-[#b7b0a6]">Save a line after a minute.</p>}
      {rows.map((r) => (
        <li key={r.t} className="rounded-2xl border border-[#524e48] bg-[#3a3733] px-4 py-3 text-sm">
          <p className="text-[10px] uppercase tracking-widest text-[#b4aee0]">
            {r.t.slice(0, 10)} · {ATTENTION_PROMPTS.find((p) => p.id === r.promptId)?.title || r.promptId}
          </p>
          <p className="mt-1">{r.line}</p>
        </li>
      ))}
    </ul>
  );
}
