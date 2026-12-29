import StudioShell from "@/components/studio/StudioShell";
import LawApp from "@/components/studio/LawApp";

export default function LawPage() {
  return (
    <StudioShell title="Law" hero="/house/lum-hero-law.jpg">
      <p className="mb-2 text-sm font-semibold text-iris">
        True Law
      </p>
      <LawApp />
    </StudioShell>
  );
}
