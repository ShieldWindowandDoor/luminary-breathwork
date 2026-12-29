import type { ReactNode } from "react";

/** The dark panel every timed practice runs in. */
export default function Stage({
  children,
  tall = false,
}: {
  children: ReactNode;
  tall?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl bg-ink text-white [--slider:#f2b84b] ${
        tall ? "h-[max(660px,calc(100dvh-190px))]" : ""
      }`}
    >
      {children}
    </div>
  );
}
