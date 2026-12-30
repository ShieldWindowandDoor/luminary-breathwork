import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";

const GROUPS: { title: string; rooms: [string, string, string][] }[] = [
  {
    title: "Body",
    rooms: [
      [
        "/breathwork",
        "Breathwork",
        "Guided breathing, timed breath holds, and three short tests: how long before you want a breath, how slowly you can breathe out, and how many breaths you take in a minute.",
      ],
      [
        "/yoga",
        "Yoga",
        "Pick a pose by what you want help with, then time your longest hold. Or follow a short sequence for stress, hips or evening.",
      ],
    ],
  },
  {
    title: "Mind",
    rooms: [
      [
        "/meditation",
        "Meditation",
        "A timer with a bell at the start and the end. After you sit, you can write one thing you noticed.",
      ],
      [
        "/attention",
        "Attention",
        "Look at one ordinary thing for a minute, then write down what you noticed. The point is to see what is actually there.",
      ],
      [
        "/memory",
        "Memory",
        "Seven games: numbers, names and faces, a word list, matching letters, finding pairs, a grid of lights, and a memory palace.",
      ],
      [
        "/patience",
        "Patience",
        "Seven games about waiting and holding back: sit still until a bell, move a dot slowly along a line, guess when a set time is up, tap only a gold star, decide when to take a growing pot of coins, water a plant once a day, and play solitaire.",
      ],
      [
        "/loci",
        "Memory palace course",
        "The method behind the palace game. You store a list along a route through a place you know, then walk the route in your head to get the list back.",
      ],
      [
        "/chess",
        "Chess",
        "Learn to play without seeing the board, starting with single squares. You can also play the computer, or a person.",
      ],
      [
        "/puzzles",
        "Puzzles",
        "Two sets of number, letter, shape and logic questions, in the style of classic IQ tests.",
      ],
      [
        "/reaction",
        "Reaction",
        "Tap when the screen turns green. Most people land between 200 and 300 milliseconds.",
      ],
      [
        "/esp",
        "ESP practice",
        "Guess hidden cards, boxes and scenes. The app compares your hits with what luck alone would give.",
      ],
    ],
  },
  {
    title: "Inner",
    rooms: [
      [
        "/dreams",
        "Dreams",
        "A log for the evening and the morning, so you remember more dreams. Later chapters cover noticing, while you are still asleep, that you are dreaming.",
      ],
      [
        "/psychic",
        "Psychic",
        "The history of the subject, the methods people have used, and a guessing drill scored against chance.",
      ],
      [
        "/mediumship",
        "Mediumship",
        "How a sitting works, what counts as evidence, and a sheet for practicing with someone.",
      ],
      [
        "/christos",
        "Christos",
        "What anointing meant in the ancient world, how churches still use chrism, and a quiet sit at the end.",
      ],
    ],
  },
  {
    title: "Speech and law",
    rooms: [
      [
        "/persuasion",
        "Conversation",
        "Cards for speaking out loud for one minute: asking, selling, listening, setting a boundary, and more.",
      ],
      [
        "/law",
        "Law",
        "Common law, equity, trusts, procedure, contracts and property. These courses are still being filled in.",
      ],
    ],
  },
];

const FIRST: [string, string, string][] = [
  ["/memory?game=span", "Numbers, two minutes", "Digits appear, then hide. Type them back. Most adults get about seven."],
  ["/meditation", "A five-minute sit", "Set the timer, sit, and stop when the bell rings. One thing you noticed is enough afterward."],
  ["/dreams", "Tonight", "Before sleep, save one line about what you hope to remember. In the morning, write whatever you still have."],
];

export default function PrimerPage() {
  return (
    <StudioShell
      title="Start here"
      lead="What is in the app, and a first thing to try today."
      hero="/house/lum-hero-house.jpg"
    >
      <div className="max-w-3xl space-y-10 text-body">
        <section className="space-y-4">
          <h2 className="text-3xl text-ink">What this is</h2>
          <p>
            Each room is one practice. Some are games with a score. Some are timers. Some are courses you read
            chapter by chapter. Every room is open from the front page on your first visit.
          </p>
          <p>
            Your best scores are saved on this device. Sign in on your page if you want them kept with your
            account and posted to the scoreboard. Practice and finished course chapters also earn XP. Every
            100 XP is a new level, and your level is shown on your page.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl text-ink">A first visit</h2>
          <p>
            Ten or fifteen minutes is enough. Pick one of these, do it once, and stop. Coming back tomorrow
            matters more than finishing the list.
          </p>
          <ul className="grid gap-3 sm:grid-cols-3">
            {FIRST.map(([href, title, text]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block h-full rounded-2xl border border-line bg-white p-4 hover:border-iris"
                >
                  <span className="block font-bold text-ink">{title}</span>
                  <span className="mt-1.5 block text-sm">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {GROUPS.map((group) => (
          <section key={group.title} className="space-y-4">
            <h2 className="text-3xl text-ink">{group.title}</h2>
            <ul className="space-y-3">
              {group.rooms.map(([href, title, text]) => (
                <li key={href} className="rounded-2xl border border-line bg-white p-5">
                  <Link href={href} className="font-bold text-iris underline underline-offset-4">
                    {title}
                  </Link>
                  <p className="mt-1.5">{text}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="space-y-4">
          <h2 className="text-3xl text-ink">How the courses work</h2>
          <p>
            Psychic, mediumship, Christos, dreams, conversation, meditation, attention, the memory palace
            and law are courses. You read a chapter, then answer a few questions about what you just read.
            Pass, and the next chapter opens. Miss too many, and you can read it again and try once more.
            Your page shows how far you have got in each one.
          </p>
          <p>
            The games and timers have no chapters. Open them and play.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl text-ink">A simple week</h2>
          <p>
            Choose one body room and one mind room, and give each of them a few minutes on most days. If you
            care about dreams, add the evening line and the morning note. One room done properly does more
            than a quick look at ten.
          </p>
          <p>
            <Link href="/you" className="font-semibold text-iris underline underline-offset-4">
              Your page
            </Link>{" "}
            shows your level, your courses and your best scores.{" "}
            <Link href="/board" className="font-semibold text-iris underline underline-offset-4">
              Scores
            </Link>{" "}
            shows what other people have posted.
          </p>
        </section>
      </div>
    </StudioShell>
  );
}
