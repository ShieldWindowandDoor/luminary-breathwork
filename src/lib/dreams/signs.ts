export type SignKind = "body" | "place" | "people" | "physics" | "text" | "time" | "feeling";

export type DreamSign = {
  id: string;
  kind: SignKind;
  name: string;
  line: string;
  check: string;
};

export const SIGN_KINDS: { id: SignKind; name: string }[] = [
  { id: "body", name: "Body" },
  { id: "place", name: "Place" },
  { id: "people", name: "People" },
  { id: "physics", name: "Physics" },
  { id: "text", name: "Text and light" },
  { id: "time", name: "Time" },
  { id: "feeling", name: "Feeling" },
];

export const DREAM_SIGNS: DreamSign[] = [
  {
    id: "hands",
    kind: "body",
    name: "Hands",
    line: "Fingers extra, missing, melting, or too far away.",
    check: "Look at your hands. Count. Look away. Count again.",
  },
  {
    id: "teeth",
    kind: "body",
    name: "Teeth",
    line: "Loose, crumbling, or a mouth that will not close.",
    check: "Press tongue to teeth. Do they stay?",
  },
  {
    id: "feet",
    kind: "body",
    name: "Feet",
    line: "Floor that will not meet you, or shoes that change.",
    check: "Feel the soles. Stamp once.",
  },
  {
    id: "face",
    kind: "body",
    name: "Face in glass",
    line: "A mirror that lags, ages, or shows someone else.",
    check: "Find a reflection. Blink. Still you?",
  },
  {
    id: "voice",
    kind: "body",
    name: "Voice",
    line: "You cannot shout, or the shout makes no sound.",
    check: "Say your name out loud. Hear it.",
  },
  {
    id: "flight",
    kind: "body",
    name: "Lift",
    line: "Stairs skip, body floats, jump lasts too long.",
    check: "Jump an inch. Gravity should win at once.",
  },
  {
    id: "house",
    kind: "place",
    name: "Wrong house",
    line: "Your home with extra rooms, or a childhood house now.",
    check: "Name the room you are actually in.",
  },
  {
    id: "school",
    kind: "place",
    name: "School again",
    line: "A test you did not study, a locker that will not open.",
    check: "Ask: what year is it on my watch?",
  },
  {
    id: "work",
    kind: "place",
    name: "Work at night",
    line: "The job, but the lights are wrong, or no one else came.",
    check: "Look at a clock twice.",
  },
  {
    id: "city",
    kind: "place",
    name: "City mash",
    line: "Two towns stitched, a street that loops.",
    check: "Read a street sign twice.",
  },
  {
    id: "water",
    kind: "place",
    name: "Water where it should not be",
    line: "Flooded hall, indoor rain, a dry sea.",
    check: "Touch a wall. Is it wet in waking life?",
  },
  {
    id: "door",
    kind: "place",
    name: "Door",
    line: "A door that leads to the same room, or to a cliff.",
    check: "Use doors as a check all day. Ask before you walk through.",
  },
  {
    id: "dead",
    kind: "people",
    name: "The dead visiting",
    line: "Someone gone is ordinary in the scene.",
    check: "If they are here, ask: am I dreaming?",
  },
  {
    id: "stranger-known",
    kind: "people",
    name: "Known stranger",
    line: "A face you “know” with no name, or a name with the wrong face.",
    check: "Ask their name twice.",
  },
  {
    id: "crowd",
    kind: "people",
    name: "Crowd",
    line: "Faces smear, or everyone has the same face.",
    check: "Pick one face. Does it hold?",
  },
  {
    id: "child-you",
    kind: "people",
    name: "You, younger",
    line: "You are a child in a now that is adult.",
    check: "Look at your hands and your height.",
  },
  {
    id: "chase",
    kind: "people",
    name: "Chase",
    line: "Something behind you that you never see.",
    check: "If you are running, stop and look. Ask the question.",
  },
  {
    id: "authority",
    kind: "people",
    name: "Authority",
    line: "A cop, teacher, or judge with no badge that stays.",
    check: "Read the badge twice.",
  },
  {
    id: "gravity",
    kind: "physics",
    name: "Gravity",
    line: "Fall that does not end, or a fall that becomes flight.",
    check: "Drop a small thing. It should fall.",
  },
  {
    id: "light-switch",
    kind: "physics",
    name: "Switch",
    line: "Lights that ignore the switch, or a lamp that is also a window.",
    check: "Flip a switch twice. Does the room obey?",
  },
  {
    id: "phone",
    kind: "physics",
    name: "Phone",
    line: "Buttons that melt, a call with no sound, a screen of fog.",
    check: "Unlock a phone. Read one word twice.",
  },
  {
    id: "car",
    kind: "physics",
    name: "Vehicle",
    line: "A car you cannot steer, or a bike in a house.",
    check: "Name the vehicle. Feel the wheel or bars.",
  },
  {
    id: "fire",
    kind: "physics",
    name: "Fire without heat",
    line: "Flame that does not warm, or smoke with no source.",
    check: "If there is fire, ask if you are dreaming before you run the plot.",
  },
  {
    id: "animal",
    kind: "physics",
    name: "Animal that speaks",
    line: "A pet with a sentence, or a wild thing in the kitchen.",
    check: "Animals talking is a loud sign. Ask.",
  },
  {
    id: "text",
    kind: "text",
    name: "Text that will not stay",
    line: "A page that changes when you look back.",
    check: "Read a line. Look away. Read it again.",
  },
  {
    id: "clock",
    kind: "text",
    name: "Clock",
    line: "Digits that jump, a watch with extra hands.",
    check: "Check the time twice.",
  },
  {
    id: "signage",
    kind: "text",
    name: "Sign",
    line: "Letters that rearrange, a name spelled three ways.",
    check: "Any posted word, twice.",
  },
  {
    id: "device-light",
    kind: "text",
    name: "Screen glow",
    line: "A phone or TV that will not show a stable image.",
    check: "Look at a screen. Look away. Look back.",
  },
  {
    id: "book",
    kind: "text",
    name: "Book",
    line: "A book whose next page is the same page.",
    check: "Turn a page. The next should be new.",
  },
  {
    id: "late",
    kind: "time",
    name: "Late",
    line: "You missed the thing, always, and the clock agrees wrongly.",
    check: "Ask what time it is in waking life.",
  },
  {
    id: "exam",
    kind: "time",
    name: "Unprepared",
    line: "A test, a play, a job you did not train for.",
    check: "Unprepared plus odd physics is a sign.",
  },
  {
    id: "loop",
    kind: "time",
    name: "Loop",
    line: "The same hallway, the same sentence, the same knock.",
    check: "If it repeats, ask.",
  },
  {
    id: "season",
    kind: "time",
    name: "Wrong season",
    line: "Snow in July in your town, or a holiday in the office.",
    check: "Name the month you went to sleep in.",
  },
  {
    id: "dread",
    kind: "feeling",
    name: "Dread with no plot",
    line: "Fear that arrives before the monster.",
    check: "Name the feeling. Ask if the room is a dream.",
  },
  {
    id: "joy-odd",
    kind: "feeling",
    name: "Too-bright joy",
    line: "Bliss that has no cause, or love for a stranger-place.",
    check: "Joy can be a sign too. Still ask.",
  },
  {
    id: "paralysis",
    kind: "feeling",
    name: "Stuck",
    line: "You cannot move, or move through syrup.",
    check: "If you wake stuck, wait. Do not fight the body. This is not a power drill.",
  },
  {
    id: "search",
    kind: "feeling",
    name: "Search",
    line: "You are looking for a bag, a child, a key that will not exist.",
    check: "If you are hunting, pause. Ask.",
  },
  {
    id: "shame",
    kind: "feeling",
    name: "Shame costume",
    line: "Naked in the shop, wrong clothes, a crowd watching.",
    check: "Look at what you are wearing. Ask.",
  },
  {
    id: "urge",
    kind: "feeling",
    name: "Need",
    line: "Bathroom, hunger, thirst that will not resolve.",
    check: "Needs that never finish often belong to sleep.",
  },
  {
    id: "return",
    kind: "feeling",
    name: "I have been here",
    line: "A room you “remember” that waking life does not have.",
    check: "Déjà vu is a cue to ask, not a prophecy.",
  },
];

export function signsByKind(kind: SignKind | "all") {
  if (kind === "all") return DREAM_SIGNS;
  return DREAM_SIGNS.filter((s) => s.kind === kind);
}

export function signById(id: string) {
  return DREAM_SIGNS.find((s) => s.id === id);
}
