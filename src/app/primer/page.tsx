"use client";

import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import { PRIMER_CHAPTERS } from "@/lib/primer/chapters";

export default function PrimerPage() {
  return (
    <StudioShell title="Start here" hero="/house/lum-hero-house.jpg">
      <p className="mb-4 max-w-2xl text-ink">
        How the rooms fit together, then go practice.
      </p>
      <HowToPlay
        steps={[
          "Read a chapter and answer the questions to open the next one.",
          "Then choose a room and start practicing.",
        ]}
      />
      <PathGates
        pathId="primer"
        chapters={PRIMER_CHAPTERS}
      />
    </StudioShell>
  );
}
