import Link from "next/link";
import { DEGREES, degreeFor, nextDegree, XP_PER_DEGREE } from "@/lib/light";
import { xpIntoLevel } from "@/lib/xp";

export default function LightLadder({
  xp,
  level,
}: {
  xp: number;
  level: number;
}) {
  const now = degreeFor(level);
  const next = nextDegree(level);
  const into = xpIntoLevel(xp);
  const remain = XP_PER_DEGREE - into;

  return (
    <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
        Degree of light
      </p>
      <h2 className="mt-2 text-3xl font-medium tracking-tight">
        {now.name}
        <span className="ml-3 text-lg font-normal text-[#b7b0a6]">
          Degree {now.level}
        </span>
      </h2>
      <p className="mt-2 max-w-xl text-[#eee9e1]">{now.line}</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#2c2a27]">
        <div
          className="h-full rounded-full bg-[#8b85d1]"
          style={{ width: `${Math.min(100, (into / XP_PER_DEGREE) * 100)}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-[#b7b0a6]">
        {xp} XP · {remain} XP to {next.name}. One hundred XP is one degree. This
        ladder lives on You — not as a prize race.
      </p>
      <ol className="mt-6 grid gap-2 sm:grid-cols-2">
        {DEGREES.map((d) => {
          const here = d.level === Math.min(level, 12);
          const got = d.level < level;
          return (
            <li
              key={d.level}
              className={`rounded-2xl border px-4 py-3 text-sm ${
                here
                  ? "border-[#8b85d1] bg-[#8b85d1]/20"
                  : got
                    ? "border-[#524e48] bg-[#2c2a27]"
                    : "border-[#524e48] opacity-50"
              }`}
            >
              <span className="text-[10px] uppercase tracking-widest text-[#b4aee0]">
                {d.level}
              </span>
              <div className="font-medium">{d.name}</div>
              <p className="text-[#b7b0a6]">{d.line}</p>
            </li>
          );
        })}
      </ol>
      {level > 12 && (
        <p className="mt-4 text-sm text-[#eee9e1]">
          You are past the named twelve. Still Crown, degree {level}.
        </p>
      )}
      <p className="mt-6 text-sm text-[#b7b0a6]">
        Raise it in the rooms.{" "}
        <Link href="/psychic" className="text-[#b4aee0]">
          Psychic
        </Link>
        ,{" "}
        <Link href="/mediumship" className="text-[#b4aee0]">
          mediumship
        </Link>
        ,{" "}
        <Link href="/puzzles" className="text-[#b4aee0]">
          puzzles
        </Link>
        ,{" "}
        <Link href="/christos" className="text-[#b4aee0]">
          Christos
        </Link>
        ,{" "}
        <Link href="/dreams" className="text-[#b4aee0]">
          dreams
        </Link>
        , and everything else write the same ledger.
      </p>
    </div>
  );
}
