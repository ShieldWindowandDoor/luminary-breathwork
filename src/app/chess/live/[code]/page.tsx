"use client";

import { use } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HumanGame from "@/components/studio/HumanGame";

export default function LiveChessPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  return (
    <StudioShell title="Live chess" hero="/house/lum-aether-chess.jpg">
      <HumanGame initialCode={code} />
    </StudioShell>
  );
}
