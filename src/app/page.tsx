import Link from "next/link";
import { TopBar } from "@/components/studio/StudioShell";
import { STUDIOS } from "@/lib/studios";
import { HOUSE_HERO, studioArt } from "@/lib/house-art";

const LIVE = [
  "/breathwork",
  "/memory",
  "/patience",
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
  "/attention",
];

const WINGS: [string, string][] = [
  ["Mind", "Mind"],
  ["Body", "Body"],
  ["Inner", "Inner"],
  ["True Law", "Law"],
  ["Speech", "Speech"],
];

export default function StudioHubPage() {
  return (
    <div className="lum min-h-screen bg-paper text-ink">
      <TopBar />
      <header className="relative overflow-hidden bg-sand">
        <img
          src={HOUSE_HERO}
          alt=""
          className="h-40 w-full object-cover md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[46%]"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col justify-center px-4 py-10 md:min-h-80">
          <div className="md:max-w-[48%]">
            <h1 className="text-5xl leading-[1.05] md:text-6xl">Pick a room and practice</h1>
            <p className="mt-4 text-lg text-body">
              Short drills and courses. Sign in to earn XP and post your scores.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/you"
                className="rounded-[10px] bg-iris px-6 py-3 font-semibold text-white hover:bg-iris-deep"
              >
                Sign in
              </Link>
              <Link
                href="/board"
                className="rounded-[10px] border border-edge bg-white px-6 py-3 font-semibold hover:border-ink"
              >
                See the scores
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-12">
        {WINGS.map(([wing, label]) => {
          const rooms = STUDIOS.filter(
            (studio) => LIVE.includes(studio.href) && studio.kicker === wing
          );
          if (!rooms.length) return null;
          return (
            <section key={wing} className="mb-12">
              <h2 className="mb-4 text-3xl">{label}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {rooms.map((studio) => (
                  <Link
                    key={studio.href}
                    href={studio.href}
                    className="grid grid-cols-[104px_1fr] overflow-hidden rounded-2xl border border-line bg-white hover:border-iris sm:block"
                  >
                    <img
                      src={studioArt(studio.href)}
                      alt=""
                      className="h-full w-full object-cover sm:h-36"
                    />
                    <div className="p-4 sm:p-5">
                      <h3 className="text-xl font-bold">{studio.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-soft">
                        {studio.blurb}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
