import StudioShell from "@/components/studio/StudioShell";
import PatienceApp from "@/components/patience/PatienceApp";

export default function PatiencePage() {
  return (
    <StudioShell
      title="Patience"
      lead="Seven games about waiting, going slowly and holding back. Some take a minute and one takes a month."
      hero="/house/lum-hero-meditation.jpg"
    >
      <PatienceApp />
    </StudioShell>
  );
}
