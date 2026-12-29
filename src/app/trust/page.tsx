import StudioShell from "@/components/studio/StudioShell";
import LawApp from "@/components/studio/LawApp";

export default function TrustPage() {
  return (
    <StudioShell title="Trust law" hero="/house/lum-hero-trust.jpg">
      <p className="mb-6 max-w-2xl text-[#b7b0a6]">
        How a trust works, who is involved, and how property gets into one. Pass
        the funding lesson to open the document desk.
      </p>
      <LawApp branch="trusts" deskOnly />
    </StudioShell>
  );
}
