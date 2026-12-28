import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import type { ReactNode } from "react";
import HouseMark from "@/components/HouseMark";

export default function StudioShell({
  title,
  hero,
  children,
}: {
  title: string;
  hero?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#2c2a27] text-[#eee9e1]">
      <header className="relative overflow-hidden border-b border-[#524e48] bg-[#2c2a27]">
        {hero && (
          <div className="pointer-events-none absolute inset-0">
            <img
              src={hero}
              alt=""
              className="h-full w-full object-cover contrast-125 brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a1816] via-[#1a1816]/85 to-[#1a1816]/40" />
          </div>
        )}
        <div className="relative mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <HouseMark size={36} />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                Luminaries
              </p>
              <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/you"
              className="rounded-full border border-[#524e48] bg-[#2c2a27]/70 px-3 py-2 text-sm hover:border-[#6d675f]"
            >
              You · light
            </Link>
            <Link
              href="/board"
              className="rounded-full border border-[#524e48] bg-[#2c2a27]/70 px-3 py-2 text-sm hover:border-[#6d675f]"
            >
              Board
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#524e48] bg-[#3a3733]/90 px-4 py-2 text-sm text-[#eee9e1] hover:border-[#6d675f]"
            >
              <LayoutDashboard className="h-4 w-4" />
              Studios
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
