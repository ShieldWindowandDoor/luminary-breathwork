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
    <div className="rounded-3xl border border-line bg-white p-6">
      <p className="text-sm font-semibold text-iris">
        Your level
      </p>
      <h2 className="mt-2 text-3xl font-medium tracking-tight">
        {now.name}
        <span className="ml-3 text-lg font-normal text-soft">
          Level {now.level}
        </span>
      </h2>
      <p className="mt-2 max-w-xl text-ink">{now.line}</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-paper">
        <div
          className="h-full rounded-full bg-iris"
          style={{ width: `${Math.min(100, (into / XP_PER_DEGREE) * 100)}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-soft">
        {xp} XP · {remain} XP to {next.name}. Every 100 XP is a new level.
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
                  ? "border-iris bg-iris-soft"
                  : got
                    ? "border-line bg-paper"
                    : "border-line opacity-75"
              }`}
            >
              <span className="text-[10px] text-iris">
                {d.level}
              </span>
              <div className="font-medium">{d.name}</div>
              <p className="text-soft">{d.line}</p>
            </li>
          );
        })}
      </ol>
      {level > 12 && (
        <p className="mt-4 text-sm text-ink">
          You have passed all twelve named levels. You are on level {level}.
        </p>
      )}
    </div>
  );
}
