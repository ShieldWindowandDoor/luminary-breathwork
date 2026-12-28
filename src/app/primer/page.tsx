"use client";

import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import Link from "next/link";
import { PRIMER_CHAPTERS } from "@/lib/primer/chapters";

export default function PrimerPage() {
  return (
    <StudioShell title="House primer" hero="/house/lum-aether-house.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        How the house works, in order. One login. Rooms for body, mind, inner
        work, law, and speech. Degrees of light live on{" "}
        <Link href="/you" className="text-[#b4aee0]">
          You
        </Link>
        . Not a diploma. Not a church with a price list.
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
