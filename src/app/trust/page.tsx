import StudioShell from "@/components/studio/StudioShell";
import LawApp from "@/components/studio/LawApp";

export default function TrustPage() {
  return (
    <StudioShell title="Trust law" hero="/house/lum-aether-trust.jpg">
      <p className="mb-6 max-w-2xl text-[#b7b0a6]">
        Trusts are a branch of Law, born in equity — not a separate religion of
        paperwork. Pass funding to open the document desk. Not legal advice.
      </p>
      <LawApp branch="trusts" deskOnly />
    </StudioShell>
  );
}
