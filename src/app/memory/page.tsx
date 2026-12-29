"use client";

import StudioShell from "@/components/studio/StudioShell";
import MemoryApp from "@/components/studio/MemoryApp";

export default function MemoryPage() {
  return (
    <StudioShell
      title="Memory"
      lead="Seven games for numbers, names, words, letters, pictures and places. Each takes a minute or two."
      hero="/house/lum-hero-memory.jpg"
    >
      <MemoryApp />
    </StudioShell>
  );
}
