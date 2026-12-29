"use client";

import { ScreenTitle } from "./ui/controls";

const ARTICLES: { id: string; title: string; body: string[] }[] = [
  {
    id: "mechanics",
    title: "What happens when you breathe",
    body: [
      "Your diaphragm is a dome of muscle under your lungs. When it tightens it flattens, your lungs are pulled open, and air comes in. When it relaxes, the air goes out by itself. A quiet breath moves about half a litre. A full one can move four litres or more.",
      "Breathing runs by itself, and you can also take it over whenever you like. Very few body systems work both ways. That is why breath is such a useful handle: by changing it on purpose you also change your heart rate and how alert you feel.",
      "Your heart speeds up slightly each time you breathe in and slows slightly each time you breathe out. Making the breath out longer gives you more of the slowing half. That is the idea behind most calming patterns.",
    ],
  },
  {
    id: "co2",
    title: "Why you feel the need to breathe",
    body: [
      "The urge to breathe comes mostly from carbon dioxide building up, long before oxygen runs low. Sensors in your brainstem and arteries notice the rise and push you to take a breath.",
      "Practice makes that push feel less alarming. People who train breath holds still get the urge, and they learn to stay relaxed for longer after it arrives.",
      "Carbon dioxide also helps your blood hand over its oxygen. When there is more of it, blood lets go of oxygen more easily. The Danish scientist Christian Bohr described this in 1904, and it is called the Bohr effect. Fast heavy breathing washes carbon dioxide out, which is why it can leave you dizzy with tingling fingers even though you are taking in plenty of air.",
    ],
  },
  {
    id: "nose",
    title: "Nose or mouth",
    body: [
      "Your nose warms, dampens and filters air before it reaches your lungs. It also adds a little nitric oxide, a gas made in the sinuses that helps blood vessels in the lungs open.",
      "The nose is narrower than the mouth, so it slows you down without any effort. Use it for breathing in unless an exercise says otherwise. Breathing out through pursed lips is fine when you want a long, slow breath out.",
      "If one side feels blocked, that is normal. The two sides take turns being more open, swapping every few hours.",
    ],
  },
  {
    id: "slow",
    title: "Six breaths a minute",
    body: [
      "Most adults take somewhere between 12 and 20 breaths a minute at rest. At around six, something interesting happens: the rise and fall of your heart rate lines up with a slower rhythm in your blood pressure, and the two swing together.",
      "Researchers call this resonance. The best rate varies from person to person, usually between about four and a half and seven breaths a minute. Try five seconds in and five out, then five and a half, and keep whichever feels smoothest.",
      "Ten minutes a day is a sensible amount. If you feel short of air, you are probably breathing too deeply. Keep it slow and make each breath smaller.",
    ],
  },
  {
    id: "sigh",
    title: "The double breath in",
    body: [
      "Take a breath in through your nose, then a second short sip on top of it, then let a long breath out through your mouth. This is called a physiological sigh, and your body does it by itself every few minutes, even while you sleep.",
      "Your lungs hold hundreds of millions of tiny air sacs, and some of them slowly collapse during quiet breathing. The second sip helps pop them open again.",
      "One to three of these is enough to take the edge off a tense moment, and nobody around you needs to notice. In a 2023 Stanford study, five minutes a day of this kind of breathing improved people's mood over a month.",
    ],
  },
  {
    id: "holds",
    title: "Getting better at holds",
    body: [
      "Relaxing comes first. Tense muscles burn oxygen, so let your face, shoulders and stomach go soft before you start.",
      "Hold with your ribs and diaphragm, and keep your throat loose. If you hear creaking, or your voice is rough afterwards, you are clamping your vocal cords shut. To check, try mouthing words during the hold. If you can move your tongue freely, your throat is relaxed.",
      "Three to five holds with a couple of minutes of rest between them works better than one all-out attempt. Two or three days a week is plenty. Expect good days and bad ones, since sleep, food and stress all show up in your times.",
    ],
  },
  {
    id: "sleep",
    title: "Breathing for sleep",
    body: [
      "At night, use patterns where the breath out is longer than the breath in. Four in and six out is a gentle start. The 4-7-8 pattern is stronger, because of the long hold.",
      "Humming on the way out helps to lengthen the breath and gives your mind one simple thing to follow.",
      "Leave fast breathing and hard holds for earlier in the day. They wake you up.",
    ],
  },
  {
    id: "progress",
    title: "How to tell it is working",
    body: [
      "Look at your resting breath rate first. As the weeks go by, it often drifts down, and you take fewer breaths without trying.",
      "The BOLT test, in Tests, times how long you can comfortably wait after a normal breath out. Take it at the same time of day, once a week. A rise of a few seconds over a month is good progress.",
      "The other sign is harder to measure. You start noticing that you are holding your breath over an email, and you let it go.",
    ],
  },
];

export default function Learn() {
  return (
    <div>
      <ScreenTitle title="Learn">How breathing works, and how to get more out of the practice.</ScreenTitle>
      <div className="divide-y divide-line rounded-2xl border border-line bg-white">
        {ARTICLES.map((a, i) => (
          <details key={a.id} open={i === 0} className="group px-5 md:px-7">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
              <span className="font-display text-xl font-semibold">{a.title}</span>
              <span aria-hidden className="text-2xl leading-none text-iris group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="max-w-2xl space-y-3 pb-6 leading-7 text-body">
              {a.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
