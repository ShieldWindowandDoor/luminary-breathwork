"use client";

import { useEffect, useRef } from "react";
import { useAppContext } from "@/lib/store";

export default function SafetyModal() {
  const { isSafetyModalOpen, setSafetyModalOpen } = useAppContext();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isSafetyModalOpen && !d.open) d.showModal();
    if (!isSafetyModalOpen && d.open) d.close();
  }, [isSafetyModalOpen]);

  const close = () => setSafetyModalOpen(false);

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby="safety-title"
      className="m-auto max-h-[88dvh] w-[min(620px,calc(100vw-2rem))] overflow-y-auto rounded-3xl bg-white p-0 text-ink backdrop:bg-ink/70"
    >
      <div className="space-y-5 p-6 md:p-8">
        <h2 id="safety-title" className="text-3xl">
          Before you start
        </h2>
        <section className="rounded-2xl bg-[#fdf0d3] p-5">
          <h3 className="font-semibold">Where to practice</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              Sit or lie down, well away from water. Fainting in a bath or a pool can drown you, even in
              shallow water.
            </li>
            <li>Wait until you are parked. Fast breathing and long holds can make you light-headed.</li>
            <li>Leave an hour or two after a big meal before anything intense.</li>
          </ul>
        </section>
        <section>
          <h3 className="font-semibold">When to stop</h3>
          <p className="mt-1 text-body">
            Go back to normal breathing if you feel very dizzy, get chest pain or a racing heart, or your
            hands start to cramp. A little tingling during fast breathing is common and passes in a minute
            or two. Call for help if chest pain does not go away.
          </p>
        </section>
        <section>
          <h3 className="font-semibold">Check with your doctor first</h3>
          <p className="mt-1 text-body">
            Do this if you are pregnant, or if you have heart disease, high blood pressure, asthma or
            another lung condition, epilepsy, or a history of fainting. Skip the fast breathing and long
            holds until you have asked. The slow patterns are the gentlest place to begin.
          </p>
        </section>
        <section>
          <h3 className="font-semibold">Look after your voice</h3>
          <p className="mt-1 text-body">
            If you hear creaking during a hold, your throat is clamped shut. Loosen your jaw and hold with
            your ribs and belly.
          </p>
        </section>
        <button
          onClick={close}
          className="w-full rounded-[10px] bg-iris px-6 py-3 font-semibold text-white hover:bg-iris-deep"
        >
          Close
        </button>
      </div>
    </dialog>
  );
}
