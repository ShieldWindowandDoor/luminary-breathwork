"use client";

import { useEffect, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import PathGates from "@/components/studio/PathGates";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";
import { CONVERSATION_CHAPTERS } from "@/lib/conversation/chapters";
import {
  DECK_META,
  cardsInDeck,
  type SpeechDeckId,
} from "@/lib/conversation/cards";
import { addSpeechLog, loadSpeechLog, speechCount, type SpeechLog } from "@/lib/conversation/log";

export default function ConversationPage() {
  const [tab, setTab] = useState<"speak" | "chapters" | "log">("speak");

  return (
    <StudioShell title="Conversation" hero="/house/lum-hero-conversation.jpg">
      <p className="mb-4 max-w-xl text-soft">
        Practice out loud for sixty seconds, alone or with someone who agreed to
        listen. Asking, selling, boundaries, listening, repair, silence, leaving
        and praise.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            ["speak", "Speak"],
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
      {tab === "speak" ? (
        <Speak />
      ) : tab === "chapters" ? (
        <PathGates
          pathId="conversation"
          chapters={CONVERSATION_CHAPTERS}
        />
      ) : (
        <Log />
      )}
    </StudioShell>
  );
}

function Speak() {
  const [deck, setDeck] = useState<SpeechDeckId>("asking");
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);

  const cards = cardsInDeck(deck);
  const card = cards[i % cards.length];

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
        addSpeechLog({
          t: new Date().toISOString(),
          deck,
          cardId: card.id,
          seconds: 60,
        });
        void grantXp(dailyPracticeSource("conversation"), 8);
      }
    }, 200);
  };

  return (
    <div>
      <HowToPlay
        steps={[
          "Choose a topic and read the card.",
          "Press Speak and talk out loud for one minute.",
          "If you practice with someone, tell them it is an exercise first.",
        ]}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {DECK_META.map((d) => (
          <button
            key={d.id}
            onClick={() => {
              setDeck(d.id);
              setI(0);
              setRunning(false);
            }}
            className={`rounded-[10px] px-4 py-2 text-sm ${
              deck === d.id ? "bg-iris text-white" : "border border-edge bg-white"
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>
      <p className="mb-3 text-sm text-soft">{DECK_META.find((d) => d.id === deck)?.line}</p>
      <div className="rounded-3xl border border-line bg-white p-8">
        <p className="text-[10px] text-iris">
          {i % cards.length + 1} / {cards.length}
        </p>
        <p className="mt-2 text-2xl font-light leading-snug">{card.line}</p>
        <p className="mt-4 text-sm text-soft">{card.hint}</p>
        <p className="mt-6 font-mono text-3xl">{running ? left : "1:00"}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          disabled={running}
          onClick={start}
          className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
        >
          Speak
        </button>
        <button
          onClick={() => {
            setI((n) => n + 1);
            setRunning(false);
          }}
          className="rounded-[10px] border border-edge px-5 py-2 text-sm"
        >
          Next card
        </button>
      </div>
    </div>
  );
}

function Log() {
  const [rows, setRows] = useState<SpeechLog[]>([]);

  useEffect(() => {
    setRows(loadSpeechLog());
  }, []);

  return (
    <div>
      <p className="mb-4 text-sm text-soft">
        Minutes finished: {rows.length}. Asking {speechCount(rows, "asking")} ·
        listening {speechCount(rows, "listening")} · boundaries {speechCount(rows, "boundaries")}.
      </p>
      <ul className="space-y-2">
        {rows.slice(0, 20).map((r, i) => (
          <li key={`${r.t}-${i}`} className="rounded-2xl border border-line bg-white px-4 py-3 text-sm">
            <p className="text-[10px] text-iris">
              {r.t.slice(0, 10)} · {r.deck} · {r.seconds}s
            </p>
            <p className="mt-1 text-soft">{r.cardId}</p>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="text-soft">Your finished minutes will show here.</p>}
    </div>
  );
}
