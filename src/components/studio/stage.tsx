"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";

/** Buttons, sliders and saved options shared by the dark practice panels in Memory and Patience. */

export const goldBtn =
  "rounded-[10px] bg-gold px-7 py-3 font-bold text-ink hover:bg-[#ffcb68] disabled:cursor-default disabled:opacity-40";

export const darkChoice =
  "rounded-[10px] border border-white/35 px-4 py-2.5 text-white hover:border-white";

export const seg = (on: boolean) =>
  `rounded-[8px] px-3.5 py-1.5 text-sm font-semibold ${on ? "bg-white text-ink" : "text-white/80 hover:text-white"}`;

export function Info({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xl">{title}</h2>
      <p className="mt-1.5">{children}</p>
    </div>
  );
}

export function StageTop({ left, right }: { left: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex min-h-10 flex-wrap items-center justify-between gap-3 font-semibold text-gold">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

export function Segments<T extends string | number>({
  options,
  value,
  onPick,
  disabled,
  label,
}: {
  options: [T, string][];
  value: T;
  onPick: (v: T) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex gap-1 rounded-[11px] bg-white/12 p-1">
      {options.map(([v, text]) => (
        <button
          key={v}
          disabled={disabled}
          aria-pressed={value === v}
          onClick={() => onPick(v)}
          className={`${seg(value === v)} disabled:opacity-50`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export function Countdown({ ms }: { ms: number }) {
  return (
    <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/15">
      <div className="lum-countdown h-full rounded-full bg-gold" style={{ animationDuration: `${ms}ms` }} />
    </div>
  );
}

export function Stepper({
  label,
  value,
  text,
  min,
  max,
  onStep,
}: {
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  onStep: (n: number) => void;
}) {
  const btn = "h-10 w-10 rounded-[8px] bg-white/15 text-xl font-bold hover:bg-white/25 disabled:opacity-40";
  return (
    <OptionRow label={label}>
      <span className="flex items-center gap-2">
        <button type="button" aria-label={`${label}: less`} className={btn} disabled={value <= min} onClick={() => onStep(value - 1)}>
          −
        </button>
        <span className="w-24 text-center font-bold tabular-nums">{text}</span>
        <button type="button" aria-label={`${label}: more`} className={btn} disabled={value >= max} onClick={() => onStep(value + 1)}>
          +
        </button>
      </span>
    </OptionRow>
  );
}

export function OptionRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="font-semibold">{label}</span>
      {children}
    </div>
  );
}

export function TimeSlider({
  label,
  value,
  text,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3 font-semibold">
        {label}
        <span className="tabular-nums">{text}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 h-8 w-full cursor-pointer accent-gold"
      />
    </label>
  );
}

export function Result({ big, children }: { big: string; children?: ReactNode }) {
  return (
    <div className="text-center" aria-live="polite">
      <p className="font-display text-6xl font-semibold">{big}</p>
      {children && <p className="mx-auto mt-4 max-w-md text-white/85">{children}</p>}
    </div>
  );
}

/** One pending timer per drill, cleared when the player leaves. */
export function useTimer() {
  const id = useRef(0);
  const clear = useCallback(() => window.clearTimeout(id.current), []);
  const after = useCallback((ms: number, fn: () => void) => {
    window.clearTimeout(id.current);
    id.current = window.setTimeout(fn, ms);
  }, []);
  useEffect(() => clear, [clear]);
  return { after, clear };
}

export const optionsBox = "mt-6 space-y-4 border-t border-white/20 pt-5 disabled:opacity-50";

export function readOptions<T>(key: string): Partial<T> {
  try {
    return (JSON.parse(localStorage.getItem(key) || "{}") ?? {}) as Partial<T>;
  } catch {
    return {};
  }
}

export function writeOptions(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing: the choice lasts until the page closes.
  }
}

export const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

export const secs = (n: number) => `${Number(n.toFixed(1))} s`;

export const clock = (ms: number) => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
