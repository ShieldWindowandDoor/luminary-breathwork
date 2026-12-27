"use client";

import StudioShell from "@/components/studio/StudioShell";
import MemoryApp from "@/components/studio/MemoryApp";

export default function MemoryPage() {
  return (
    <StudioShell title="Memory" hero="/house/lum-aether-memory.jpg">
      <MemoryApp />
    </StudioShell>
  );
}
