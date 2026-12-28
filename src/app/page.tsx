import Link from "next/link";
import HouseMark from "@/components/HouseMark";
import { STUDIOS } from "@/lib/studios";
import { HOUSE_HERO, studioArt } from "@/lib/house-art";

const LIVE = [
  "/breathwork",
  "/memory",
  "/chess",
  "/esp",
  "/reaction",
  "/law",
  "/law/trusts",
  "/meditation",
  "/yoga",
  "/persuasion",
  "/psychic",
  "/mediumship",
  "/christos",
  "/dreams",
  "/puzzles",
  "/primer",
  "/tonight",
  "/attention",
  "/loci",
];

export default function StudioHubPage() {
  return (
    <div className="min-h-screen bg-[#2c2a27] text-[#eee9e1]">
      <section className="relative overflow-hidden">
        <img
          src={HOUSE_HERO}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2c2a27]/35 via-[#2c2a27]/72 to-[#2c2a27]" />
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-16 md:pt-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">
            Luminaries
          </p>
          <div className="mt-4 flex items-center gap-3">
            <HouseMark size={44} />
            <h1 className="text-4xl font-medium tracking-tight md:text-5xl">
              One house. Many rooms.
            </h1>
          </div>
          <p className="mt-4 max-w-xl text-lg text-[#eee9e1]">
            Sign in once. Practice in the rooms. Degrees of light live on You —
            Ember through Crown. The public site is for reading and search.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/you"
              className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
            >
              You · light
            </Link>
            <Link
              href="/board"
              className="rounded-full border border-[#524e48] bg-[#3a3733]/80 px-5 py-2 text-sm"
            >
              House board
            </Link>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-4 pb-16">
        {["Body", "Mind", "Inner", "True Law", "Speech"].map((wing) => {
          const rooms = STUDIOS.filter(
            (studio) => LIVE.includes(studio.href) && studio.kicker === wing
          );
          if (!rooms.length) return null;
          return (
            <section key={wing} className="mb-12">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                {wing}
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {rooms.map((studio) => (
                  <Link
                    key={studio.href}
                    href={studio.href}
                    className="overflow-hidden rounded-2xl border border-[#524e48] bg-[#3a3733] hover:border-[#6d675f]"
                  >
                    <img
                      src={studioArt(studio.href)}
                      alt=""
                      className="h-36 w-full object-cover"
                    />
                    <div className="p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                        {studio.status === "alpha" ? "alpha" : "live"}
                      </p>
                      <h2 className="mt-2 text-2xl font-medium">{studio.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#b7b0a6]">
                        {studio.blurb}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
