import StudioShell from "@/components/studio/StudioShell";
import FreeLawApp from "@/components/studio/FreeLawApp";

export default function TrustPage() {
  return (
    <StudioShell title="Trust builders">
      <p className="mb-6 max-w-2xl text-slate-300">
        Same house as Free Law. This room starts on the trust track. Pass
        funding to open the document desk.
      </p>
      <FreeLawApp deskOnly />
    </StudioShell>
  );
}
