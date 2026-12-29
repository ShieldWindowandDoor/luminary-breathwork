import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import { LOCI_CHAPTERS } from "@/lib/loci/chapters";

export default function LociPage() {
  return (
    <StudioShell
      title="Memory palace course"
      lead="Store a list along a route through a place you know."
      hero="/house/lum-hero-memory.jpg"
    >
      <Link
        href="/memory?game=palace"
        className="mb-8 inline-block rounded-[10px] bg-iris px-6 py-3 font-semibold text-white hover:bg-iris-deep"
      >
        Play the memory palace game
      </Link>
      <PathGates pathId="loci" chapters={LOCI_CHAPTERS} />
    </StudioShell>
  );
}
