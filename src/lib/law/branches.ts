export type LawBranchId =
  | "foundations"
  | "common"
  | "equity"
  | "trusts"
  | "procedure"
  | "contracts"
  | "property";

export type LawBranch = {
  id: LawBranchId;
  title: string;
  blurb: string;
};

export const BRANCHES: LawBranch[] = [
  {
    id: "foundations",
    title: "Foundations",
    blurb: "How this room works, how to name a source, and what this is not. Not legal advice.",
  },
  {
    id: "common",
    title: "Common law",
    blurb: "Judge-made principle, precedent, holdings tied to facts. Public. Written. Argued.",
  },
  {
    id: "equity",
    title: "Equity",
    blurb: "The other half of the old dual court: conscience, injunctions, specific performance. Trusts were born here. They are not another word for equity.",
  },
  {
    id: "trusts",
    title: "Trust law",
    blurb: "Settlor, trustee, beneficiary, and funding. A working trust is a relationship with property, not a label.",
  },
  {
    id: "procedure",
    title: "Procedure",
    blurb: "Jurisdiction, standing, notice, and deadlines. How a court actually hears a case.",
  },
  {
    id: "contracts",
    title: "Contracts",
    blurb: "Offer, acceptance, consideration, and what a breach even is.",
  },
  {
    id: "property",
    title: "Property",
    blurb: "What it means to own, hold, and transfer. Title is not a slogan.",
  },
];

export function branchById(id: string) {
  return BRANCHES.find((b) => b.id === id);
}
