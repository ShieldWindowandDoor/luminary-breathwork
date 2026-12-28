"use client";

import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import { PRIMER_CHAPTERS } from "@/lib/primer/chapters";

export default function PrimerPage() {
  return (
    <StudioShell title="Start here" hero="/house/lum-hero-house.jpg">
      <p className="mb-4 max-w-2xl text-[#eee9e1]">
        How the rooms fit together, then go practice.
      </p>
      <HowToPlay
        steps={[
          "Read a chapter. Pass the gate. The next one opens.",
          "Then go practice in a room. The primer is a map, not the walk.",
          "When you are lost, come back here or open You.",
        ]}
      />
      <PathGates
        pathId="primer"
        chapters={PRIMER_CHAPTERS}
        disclaimer="This is a map of the house. It is not legal, medical, or spiritual advice. Passing a gate does not make you a lawyer, a clinician, or gifted."
      />
    </StudioShell>
  );
}
