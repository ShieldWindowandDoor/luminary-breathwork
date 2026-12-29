"use client";

import type { ReactNode } from "react";

/** Text colour is inherited so this works on white cards and on the dark practice panel. */
export function SettingSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  disabled = false,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  return (
    <label className={`block ${disabled ? "opacity-50" : ""}`}>
      <span className="flex justify-between text-sm font-medium">
        <span>{label}</span>
        <span className="tabular-nums">{value.toFixed(step % 1 !== 0 ? 1 : 0)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-1 h-7 w-full cursor-pointer accent-[var(--slider,#3d36a8)] disabled:cursor-default"
      />
    </label>
  );
}

export function Chip({
  active,
  onClick,
  children,
  disabled = false,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`rounded-[10px] border px-3 py-2 text-sm font-medium disabled:opacity-50 ${
        active ? "border-iris bg-iris text-white" : "border-edge bg-white text-ink hover:bg-sand"
      }`}
    >
      {children}
    </button>
  );
}

export function Switch({
  label,
  on,
  onToggle,
  disabled = false,
}: {
  label: string;
  on: boolean;
  onToggle: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      disabled={disabled}
      className="flex w-full items-center justify-between gap-4 py-1 text-left text-sm font-medium disabled:opacity-50"
    >
      {label}
      <span
        className={`relative h-7 w-12 shrink-0 rounded-full border ${
          on ? "border-iris bg-iris" : "border-edge bg-sand"
        }`}
      >
        <span
          className={`absolute top-0.5 h-[22px] w-[22px] rounded-full ${
            on ? "right-0.5 bg-white" : "left-0.5 bg-edge"
          }`}
        />
      </span>
    </button>
  );
}

export function ScreenTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl text-ink">{title}</h2>
      {children && <p className="mt-1.5 max-w-2xl text-body">{children}</p>}
    </div>
  );
}
