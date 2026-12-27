import { notFound } from "next/navigation";
import StudioShell from "@/components/studio/StudioShell";
import LawApp from "@/components/studio/LawApp";
import { BRANCHES, branchById, type LawBranchId } from "@/lib/law/branches";

export function generateStaticParams() {
  return BRANCHES.map((b) => ({ branch: b.id }));
}

export default async function LawBranchPage({
  params,
}: {
  params: Promise<{ branch: string }>;
}) {
  const { branch } = await params;
  const meta = branchById(branch);
  if (!meta) notFound();
  return (
    <StudioShell
      title={meta.title}
      hero={
        meta.id === "trusts" || meta.id === "equity"
          ? "/house/lum-aether-trust.jpg"
          : "/house/lum-aether-law.jpg"
      }
    >
      <p className="mb-6 max-w-2xl text-[#b7b0a6]">{meta.blurb}</p>
      <LawApp branch={meta.id as LawBranchId} />
    </StudioShell>
  );
}
