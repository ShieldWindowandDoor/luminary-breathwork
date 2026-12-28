"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";
import { dayKey, loadNights } from "@/lib/dreams/log";
import { loadSitLog } from "@/lib/meditation/sits";
import { loadSpeechLog } from "@/lib/conversation/log";
import { loadAttention } from "@/lib/attention/log";
import { loadPath } from "@/lib/path/progress";
import { PRIMER_CHAPTERS } from "@/lib/primer/chapters";

export default function TonightPage() {
  const [card, setCard] = useState({
    evening: false,
    morning: false,
    sit: false,
    speech: false,
    attention: false,
    primer: 0,
  });

  useEffect(() => {
    const today = dayKey();
    const night = loadNights().find((n) => n.day === today);
    const sits = loadSitLog().some((s) => s.t.slice(0, 10) === today);
    const speech = loadSpeechLog().some((s) => s.t.slice(0, 10) === today);
    const att = loadAttention().some((s) => s.t.slice(0, 10) === today);
    setCard({
      evening: Boolean(night?.evening),
      morning: Boolean(night?.line),
      sit: sits,
      speech,
      attention: att,
      primer: loadPath("primer").passed.length,
    });
  }, []);

  const rows = [
    { ok: card.evening, href: "/dreams", label: "Evening sentence", hint: "Dreams → Every night" },
    { ok: card.morning, href: "/dreams", label: "Morning line", hint: "Write none if there is none" },
    { ok: card.sit, href: "/meditation", label: "A sit", hint: "Arrive, stay, note" },
    { ok: card.speech, href: "/persuasion", label: "One spoken minute", hint: "Ask, listen, or a boundary" },
    { ok: card.attention, href: "/attention", label: "One object", hint: "Five facts. Then stop." },
  ];

  return (
    <StudioShell title="Tonight" hero="/house/lum-aether-house.jpg">
      <p className="mb-6 max-w-xl text-[#b7b0a6]">
        Do not tour the hub. Pick a few. The primer is the map (
        {card.primer} / {PRIMER_CHAPTERS.length} gates). Degrees of light still
        live on{" "}
        <Link href="/you" className="text-[#b4aee0]">
          You
        </Link>
        .
      </p>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.label}>
            <Link
              href={r.href}
              className="flex items-center justify-between rounded-2xl border border-[#524e48] bg-[#3a3733] px-4 py-4 hover:border-[#8b85d1]"
            >
              <span>
                <span className="font-medium">{r.label}</span>
                <span className="mt-1 block text-sm text-[#b7b0a6]">{r.hint}</span>
              </span>
              <span className="text-sm text-[#b4aee0]">{r.ok ? "done" : "open"}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/yoga" className="rounded-full border border-[#524e48] px-4 py-2 text-sm hover:border-[#8b85d1]">
          Evening yoga
        </Link>
        <Link href="/primer" className="rounded-full border border-[#524e48] px-4 py-2 text-sm hover:border-[#8b85d1]">
          Primer
        </Link>
        <Link href="/loci" className="rounded-full border border-[#524e48] px-4 py-2 text-sm hover:border-[#8b85d1]">
          Palace walk
        </Link>
      </div>
    </StudioShell>
  );
}
