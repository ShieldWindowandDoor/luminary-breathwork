"use client";

import { useState } from "react";

export default function HowToPlay({ steps }: { steps: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="rounded-full border border-[#524e48] px-3 py-1.5 text-sm text-[#eee9e1] hover:border-[#6d675f]"
        aria-expanded={open}
      >
        {open ? "Hide how to play" : "How to play"}
      </button>
      {open && (
        <ol className="mt-3 max-w-xl list-decimal space-y-1.5 rounded-2xl border border-[#524e48] bg-[#3a3733] px-6 py-4 text-sm leading-relaxed text-[#eee9e1]">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
