import Link from "next/link";
import { Wind } from "lucide-react";
import { STUDIOS } from "@/lib/studios";

export default function StudioHubPage() {
  return (
    <div className="min-h-screen bg-[#2c2a27] text-[#eee9e1]">
      <div className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
          Luminaries
        </p>
        <div className="mt-4 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8b85d1]">
            <Wind className="h-5 w-5 text-white" />
          </span>
          <h1 className="text-4xl font-medium tracking-tight md:text-5xl">
            One house. Many rooms.
          </h1>
        </div>
        <p className="mt-4 max-w-xl text-lg text-[#b7b0a6]">
          Sign in once. Practice in the rooms. XP and levels live on this
          house — the public site is for reading and search.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/you"
            className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            You
          </Link>
          <Link
            href="/board"
            className="rounded-full border border-[#524e48] bg-[#3a3733] px-5 py-2 text-sm"
          >
            House board
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STUDIOS.filter((studio) =>
            ["/breathwork", "/memory", "/chess", "/esp", "/reaction", "/law", "/law/trusts"].includes(
              studio.href
            )
          ).map((studio) => (
            <Link
              key={studio.href}
              href={studio.href}
              className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-6 hover:border-[#6d675f]"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                {studio.kicker}
                {studio.status === "alpha" ? " · alpha" : ""}
              </p>
              <h2 className="mt-2 text-2xl font-medium">{studio.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#b7b0a6]">
                {studio.blurb}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
