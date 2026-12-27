import StudioShell from "@/components/studio/StudioShell";
import LawApp from "@/components/studio/LawApp";

export default function LawPage() {
  return (
    <StudioShell title="Law" hero="/house/lum-aether-law.jpg">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
        True Law
      </p>
      <LawApp />
    </StudioShell>
  );
}
