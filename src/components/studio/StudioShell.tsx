import Link from "next/link";
import type { ReactNode } from "react";
import HouseMark from "@/components/HouseMark";

const NAV = [
  { href: "/", label: "All rooms" },
  { href: "/board", label: "Scores" },
  { href: "/you", label: "You" },
];

export function TopBar() {
  return (
    <div className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label="Luminaries home" className="flex items-center gap-2.5 font-semibold text-ink">
          <HouseMark size={32} />
          <span className="hidden sm:inline">Luminaries</span>
        </Link>
        <nav className="flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-[10px] px-3 py-2 text-sm font-medium text-ink hover:bg-sand"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default function StudioShell({
  title,
  lead,
  hero,
  children,
}: {
  title: string;
  lead?: ReactNode;
  hero?: string;
  children: ReactNode;
}) {
  return (
    <div className="lum min-h-screen bg-paper text-ink">
      <TopBar />
      <header className="relative overflow-hidden bg-sand">
        {hero && (
          <img
            src={hero}
            alt=""
            className="h-28 w-full object-cover md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[42%]"
          />
        )}
        <div className="relative mx-auto flex max-w-5xl flex-col justify-center px-4 py-7 md:min-h-44">
          <div className="md:max-w-[52%]">
            <h1 className="text-4xl leading-tight md:text-5xl">{title}</h1>
            {lead && <p className="mt-3 text-body">{lead}</p>}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
