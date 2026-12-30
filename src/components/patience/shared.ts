import { useEffect } from "react";

export const quietBtn =
  "rounded-[10px] border border-white/40 px-6 py-3 font-bold text-white hover:border-white disabled:opacity-40";

/** Keeps a phone screen from locking in the middle of a round. */
export function useAwake(on: boolean) {
  useEffect(() => {
    if (!on || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let left = false;
    navigator.wakeLock
      .request("screen")
      .then((l) => {
        if (left) void l.release();
        else lock = l;
      })
      .catch(() => {});
    return () => {
      left = true;
      void lock?.release().catch(() => {});
    };
  }, [on]);
}

export const minutes = (n: number) => `${n} ${n === 1 ? "minute" : "minutes"}`;
