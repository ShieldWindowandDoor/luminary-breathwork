"use client";

import { useEffect, useRef, useState } from "react";
import { houseBell } from "@/lib/bell";
import { clamp, clock, goldBtn, OptionRow, optionsBox, readOptions, Result, Segments, StageTop, Stepper, writeOptions } from "@/components/studio/stage";
import { useAwake } from "./shared";

type Options = { at: number; offers: boolean; bank: number };
const KEY = "lum-patience-pot-v1";
const DEFAULTS: Options = { at: 1, offers: true, bank: 0 };
const LENGTHS = [1, 2, 3, 5, 10, 15];
const OFFER_MS = 6000;

/** Slow at first, faster later, and doubled for going all the way. */
const worth = (share: number, mins: number) => (share >= 1 ? 200 * mins : Math.round(100 * mins * share * share));

export default function PotGame({ onBest }: { onBest: (n: number) => void }) {
  const [settings, setSettings] = useState<Options>(DEFAULTS);
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [ms, setMs] = useState(0);
  const [offer, setOffer] = useState<{ coins: number; until: number } | null>(null);
  const [got, setGot] = useState({ coins: 0, full: false, at: 0 });
  const nextOffer = useRef(0);
  const mins = LENGTHS[settings.at];
  const total = mins * 60_000;
  const now = worth(ms / total, mins);
  useAwake(phase === "run");

  useEffect(() => {
    const s = readOptions<Options>(KEY);
    setSettings({
      at: Number.isFinite(s.at) ? clamp(Math.round(Number(s.at)), 0, LENGTHS.length - 1) : DEFAULTS.at,
      offers: s.offers ?? DEFAULTS.offers,
      bank: Math.max(0, Number(s.bank) || 0),
    });
  }, []);

  const change = (patch: Partial<Options>) => {
    const updated = { ...settings, ...patch };
    setSettings(updated);
    writeOptions(KEY, updated);
  };

  const take = (coins: number, at: number) => {
    const full = at >= total;
    if (full) houseBell();
    setGot({ coins, full, at });
    change({ bank: settings.bank + coins });
    onBest(coins);
    setOffer(null);
    setPhase("done");
  };
  const takeRef = useRef(take);
  takeRef.current = take;

  useEffect(() => {
    if (phase !== "run") return;
    const began = performance.now();
    const gap = () => 12_000 + Math.random() * 14_000;
    nextOffer.current = gap();
    const tick = window.setInterval(() => {
      const t = Math.min(total, performance.now() - began);
      setMs(t);
      if (t >= total) return takeRef.current(worth(1, mins), t);
      setOffer((o) => (o && t > o.until ? null : o));
      if (settings.offers && t > nextOffer.current && total - t > OFFER_MS + 2000) {
        // Always more than the pot is worth now, and always less than waiting to the end.
        const coins = Math.min(worth(t / total, mins) + Math.round(mins * (12 + Math.random() * 25)), 150 * mins);
        setOffer({ coins, until: t + OFFER_MS });
        nextOffer.current = t + OFFER_MS + gap();
      }
    }, 100);
    const away = () => {
      const t = Math.min(total, performance.now() - began);
      if (document.hidden && t < total) takeRef.current(worth(t / total, mins), t);
    };
    document.addEventListener("visibilitychange", away);
    return () => {
      window.clearInterval(tick);
      document.removeEventListener("visibilitychange", away);
    };
    // The round keeps the settings it started with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const size = 60 + 130 * (ms / total);

  if (phase === "run")
    return (
      <>
        <StageTop left={`${clock(ms)} of ${clock(total)}`} right={`Wait it out for ${worth(1, mins)}`} />
        <div className="flex min-h-72 flex-1 items-center justify-center py-6">
          <span className="flex items-center justify-center rounded-full bg-gold/25" style={{ width: size + 40, height: size + 40 }}>
            <span className="flex items-center justify-center rounded-full bg-gold text-3xl font-bold tabular-nums text-ink" style={{ width: size, height: size }}>
              {now}
            </span>
          </span>
        </div>
        <div className="mb-3 min-h-16">
          {offer && (
            <button className="w-full rounded-[10px] bg-white px-6 py-4 font-bold text-ink hover:bg-sand" onClick={() => take(offer.coins, ms)}>
              Quick offer: {offer.coins} coins now. {Math.max(1, Math.ceil((offer.until - ms) / 1000))} s left
            </button>
          )}
        </div>
        <button className="w-full rounded-[10px] border border-white/40 px-6 py-4 font-bold hover:border-white" onClick={() => take(now, ms)}>
          Take {now} and stop
        </button>
      </>
    );

  return (
    <>
      <StageTop left={phase === "done" ? (got.full ? "You waited it out" : `Taken at ${clock(got.at)}`) : `${mins} min pot`} right={settings.bank > 0 && `${settings.bank.toLocaleString("en-US")} coins saved up`} />
      <div className="flex flex-1 items-center justify-center py-8">
        {phase === "done" ? (
          <Result big={`${got.coins} coins`}>
            {got.full ? "That’s the whole pot, doubled." : `Waiting to ${clock(total)} would have paid ${worth(1, mins)}.`}
          </Result>
        ) : (
          <span className="text-5xl font-bold">Ready?</span>
        )}
      </div>
      <button
        className={`${goldBtn} w-full py-4`}
        onClick={() => {
          setMs(0);
          setOffer(null);
          setPhase("run");
        }}
      >
        {phase === "done" ? "Next pot" : "Start"}
      </button>
      <fieldset className={optionsBox}>
        <legend className="sr-only">Options</legend>
        <Stepper
          label="How long the pot grows"
          value={settings.at}
          text={`${mins} min`}
          min={0}
          max={LENGTHS.length - 1}
          onStep={(at) => {
            change({ at });
            setPhase("idle");
          }}
        />
        <OptionRow label="Quick offers to tempt you">
          <Segments
            label="Quick offers to tempt you"
            options={[["on", "On"], ["off", "Off"]]}
            value={settings.offers ? "on" : "off"}
            onPick={(v) => change({ offers: v === "on" })}
          />
        </OptionRow>
      </fieldset>
    </>
  );
}
