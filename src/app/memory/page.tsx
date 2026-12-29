"use client";

import StudioShell from "@/components/studio/StudioShell";
import MemoryApp from "@/components/studio/MemoryApp";

export default function MemoryPage() {
  return (
    <StudioShell
      title="Memory"
      lead="Five short drills for numbers, names, words, letters and places. Each takes a minute or two."
      hero="/house/lum-hero-memory.jpg"
    >
      <MemoryApp />
    </StudioShell>
  );
}
