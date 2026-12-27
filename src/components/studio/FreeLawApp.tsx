"use client";

import LawApp from "./LawApp";

/** @deprecated Use LawApp. Kept so old imports keep working. */
export default function FreeLawApp({ deskOnly = false }: { deskOnly?: boolean }) {
  return <LawApp branch={deskOnly ? "trusts" : undefined} deskOnly={deskOnly} />;
}
