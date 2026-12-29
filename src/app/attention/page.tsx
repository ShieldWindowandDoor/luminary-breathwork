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
    <StudioShell title="Attention" hero="/house/lum-hero-meditation.jpg">
      <p className="mb-4 max-w-2xl text-soft">
        Look closely at one ordinary thing for a minute, then write down what
        you noticed. For a timer with your eyes closed, try{" "}
        <Link href="/meditation" className="text-iris">
          Meditation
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
            className={`rounded-[10px] px-4 py-2 text-sm ${tab === id ? "bg-iris text-white" : "border border-edge bg-white"}`}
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
          "Choose something to look at, a sound to listen to, or a feeling in your body.",
          "Start the minute and pay attention only to that.",
          "Write five facts about it, such as color, shape, sound or texture.",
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
            className={`rounded-[10px] px-4 py-2 text-sm capitalize ${
              kind === id ? "bg-iris text-white" : "border border-edge bg-white"
            }`}
          >
            {id}
          </button>
        ))}
      </div>
      <div className="rounded-3xl border border-line bg-white p-8">
        <p className="text-[10px] text-iris">
          {prompt.title} · {i % list.length + 1} / {list.length}
        </p>
        <p className="mt-2 text-2xl font-light">{prompt.line}</p>
        <p className="mt-6 font-mono text-3xl">{running ? left : "1:00"}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          disabled={running}
          onClick={start}
          className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
        >
          A minute
        </button>
        <button
          onClick={() => setI((n) => n + 1)}
          className="rounded-[10px] border border-edge px-5 py-2 text-sm"
        >
          Next
        </button>
      </div>
      <textarea
        value={line}
        onChange={(e) => setLine(e.target.value)}
        rows={3}
        placeholder="Blue glaze, chip on the rim, warm, light on the left, heavy base."
        className="mt-6 w-full rounded-xl border border-edge bg-paper px-3 py-2"
      />
      <button
        onClick={() => {
          if (!line.trim()) return;
          addAttention(prompt.id, line.trim());
          setLine("");
          void grantXp(dailyPracticeSource("attention"), 8);
        }}
        className="mt-3 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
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
      {rows.length === 0 && <p className="text-soft">Save a line after a minute.</p>}
      {rows.map((r) => (
        <li key={r.t} className="rounded-2xl border border-line bg-white px-4 py-3 text-sm">
          <p className="text-[10px] text-iris">
            {r.t.slice(0, 10)} · {ATTENTION_PROMPTS.find((p) => p.id === r.promptId)?.title || r.promptId}
          </p>
          <p className="mt-1">{r.line}</p>
        </li>
      ))}
    </ul>
  );
}
