export type SpeechDeckId =
  | "asking"
  | "selling"
  | "boundaries"
  | "listening"
  | "repair"
  | "silence"
  | "exit"
  | "praise";

export type SpeechCard = {
  id: string;
  deck: SpeechDeckId;
  line: string;
  hint: string;
};

export const DECK_META: { id: SpeechDeckId; name: string; line: string }[] = [
  { id: "asking", name: "Asking", line: "Name the thing. Wait." },
  { id: "selling", name: "Selling", line: "Offer, who, cost. Stop." },
  { id: "boundaries", name: "Boundaries", line: "What you will do." },
  { id: "listening", name: "Listening", line: "Their words. Then stop." },
  { id: "repair", name: "Repair", line: "Act, cost, next." },
  { id: "silence", name: "Silence", line: "Hold the pause." },
  { id: "exit", name: "Exit", line: "Stop when it is done." },
  { id: "praise", name: "Praise", line: "Be specific." },
];

export const SPEECH_CARDS: SpeechCard[] = [
  {
    id: "ask-1",
    deck: "asking",
    line: "Ask for twenty minutes of someone’s time this week, for a specific reason.",
    hint: "Day, length, topic. Then wait.",
  },
  {
    id: "ask-2",
    deck: "asking",
    line: "Ask a friend to tell you the last time you were hard to deal with.",
    hint: "Just listen for this minute.",
  },
  {
    id: "ask-3",
    deck: "asking",
    line: "Ask for a price in writing. Then stay quiet and wait.",
    hint: "The writing is the ask.",
  },
  {
    id: "ask-4",
    deck: "asking",
    line: "Ask to reschedule something you already agreed to, without a speech.",
    hint: "Give the new time and stop.",
  },
  {
    id: "ask-5",
    deck: "asking",
    line: "Ask for the real deadline.",
    hint: "One question.",
  },
  {
    id: "ask-6",
    deck: "asking",
    line: "Ask a neighbor for a tool you will return on a named day.",
    hint: "Name the return.",
  },
  {
    id: "ask-7",
    deck: "asking",
    line: "Ask someone to read two pages you wrote and mark what is unclear.",
    hint: "Say what “good” would look like.",
  },
  {
    id: "ask-8",
    deck: "asking",
    line: "Ask to be paid on a date. Repeat the date once. Stop.",
    hint: "Say the number and stop.",
  },
  {
    id: "ask-9",
    deck: "asking",
    line: "Ask a quiet person in a group what they think, then give them the floor.",
    hint: "Let them answer.",
  },
  {
    id: "ask-10",
    deck: "asking",
    line: "Ask for help carrying something. If they decline, say thanks.",
    hint: "The joke is a second ask.",
  },
  {
    id: "sell-1",
    deck: "selling",
    line: "Name the thing. Name who it is for. Stop.",
    hint: "One sentence each.",
  },
  {
    id: "sell-2",
    deck: "selling",
    line: "A person says “I’ll think about it.” Answer in one sentence, then wait.",
    hint: "One offer is enough.",
  },
  {
    id: "sell-3",
    deck: "selling",
    line: "Describe calmly what it costs them to leave things as they are.",
    hint: "Use one fact.",
  },
  {
    id: "sell-4",
    deck: "selling",
    line: "Offer one small next step.",
    hint: "A call, a page, a date.",
  },
  {
    id: "sell-5",
    deck: "selling",
    line: "A person says it is too expensive. Repeat the price calmly.",
    hint: "The number can stand.",
  },
  {
    id: "sell-6",
    deck: "selling",
    line: "Say who this is wrong for. Mean it.",
    hint: "Naming the wrong buyer builds trust.",
  },
  {
    id: "sell-7",
    deck: "selling",
    line: "Name one limit of the offer.",
    hint: "Honesty is part of the sell.",
  },
  {
    id: "sell-8",
    deck: "selling",
    line: "Close by asking if they want it. Then silence.",
    hint: "A yes and a no both finish the talk.",
  },
  {
    id: "sell-9",
    deck: "selling",
    line: "A friend asks for a discount because they are a friend. Answer in one line.",
    hint: "Say the price you would give anyone.",
  },
  {
    id: "sell-10",
    deck: "selling",
    line: "Walk away from an offer that would be bad for them. Say why in one sentence.",
    hint: "Turning down a sale is good practice too.",
  },
  {
    id: "bnd-1",
    deck: "boundaries",
    line: "Say no to a plan you want to skip, and stop there.",
    hint: "The no is complete.",
  },
  {
    id: "bnd-2",
    deck: "boundaries",
    line: "Someone talks over you. Take the floor back in one line.",
    hint: "Your name, then the point.",
  },
  {
    id: "bnd-3",
    deck: "boundaries",
    line: "A relative asks for money. Your answer is no. Say so.",
    hint: "Keep it about your answer.",
  },
  {
    id: "bnd-4",
    deck: "boundaries",
    line: "End a conversation that has gone past useful. Leave the room in words.",
    hint: "I am going to stop here.",
  },
  {
    id: "bnd-5",
    deck: "boundaries",
    line: "Someone wants a yes tonight. You need a night. Say that.",
    hint: "Time is a boundary.",
  },
  {
    id: "bnd-6",
    deck: "boundaries",
    line: "A joke at your expense lands wrong. Name it without a speech.",
    hint: "“That one hurts. Please leave it out.”",
  },
  {
    id: "bnd-7",
    deck: "boundaries",
    line: "Work wants you after hours. Say the hours you are available.",
    hint: "Point to your calendar.",
  },
  {
    id: "bnd-8",
    deck: "boundaries",
    line: "Someone asks a question you want to keep private. Decline the topic.",
    hint: "“I keep that private.”",
  },
  {
    id: "bnd-9",
    deck: "boundaries",
    line: "You agreed to a time. They are late again. Name the cost and the next rule.",
    hint: "Next time I leave at ten past.",
  },
  {
    id: "bnd-10",
    deck: "boundaries",
    line: "A person wants you to keep a secret that harms someone. Refuse.",
    hint: "If someone could get hurt, tell someone who can help.",
  },
  {
    id: "lis-1",
    deck: "listening",
    line: "Repeat back the last thing they said, in their words, then stop.",
    hint: "Save the fix for later.",
  },
  {
    id: "lis-2",
    deck: "listening",
    line: "Ask one honest question. Wait through the pause.",
    hint: "Be curious.",
  },
  {
    id: "lis-3",
    deck: "listening",
    line: "They are angry. Name the anger without defending yourself yet.",
    hint: "You sound furious. Then wait.",
  },
  {
    id: "lis-4",
    deck: "listening",
    line: "Close by saying what you heard.",
    hint: "Unless they asked for a plan.",
  },
  {
    id: "lis-5",
    deck: "listening",
    line: "They trail off. Wait for them to finish.",
    hint: "Count to five.",
  },
  {
    id: "lis-6",
    deck: "listening",
    line: "They tell a story you also lived. Keep yours to yourself for now.",
    hint: "This minute is theirs.",
  },
  {
    id: "lis-7",
    deck: "listening",
    line: "Ask what they want from you: hearing, help, or a decision.",
    hint: "Then do only that.",
  },
  {
    id: "lis-8",
    deck: "listening",
    line: "They contradict themselves. Reflect both lines gently.",
    hint: "You said X, and also Y.",
  },
  {
    id: "lis-9",
    deck: "listening",
    line: "A long complaint. Summarize in two sentences they could accept.",
    hint: "Check: is that close?",
  },
  {
    id: "lis-10",
    deck: "listening",
    line: "They cry. Stay, and say that it is hard.",
    hint: "Your presence helps.",
  },
  {
    id: "rep-1",
    deck: "repair",
    line: "Name something you did this month that cost someone. Repair it in three sentences.",
    hint: "Act, cost, next.",
  },
  {
    id: "rep-2",
    deck: "repair",
    line: "You interrupted them. Repair without adding your reason.",
    hint: "The reason is a second wound.",
  },
  {
    id: "rep-3",
    deck: "repair",
    line: "You were late. Repair. Include the next rule you will keep.",
    hint: "Clock plus change.",
  },
  {
    id: "rep-4",
    deck: "repair",
    line: "You made a joke that hurt someone. Apologize for the hurt.",
    hint: "Impact, then stop.",
  },
  {
    id: "rep-5",
    deck: "repair",
    line: "You promised something and let it slip. Apologize in one line.",
    hint: "New date or a clean withdrawal.",
  },
  {
    id: "rep-6",
    deck: "repair",
    line: "You told their story to a third person. Go to them and repair it.",
    hint: "The hearer is the one you harmed.",
  },
  {
    id: "rep-7",
    deck: "repair",
    line: "Say “sorry if you felt that way,” then replace it with a real repair.",
    hint: "Hear the dodge, then drop it.",
  },
  {
    id: "rep-8",
    deck: "repair",
    line: "They turn down the apology. Accept that in one line, then stop.",
    hint: "They can take their time.",
  },
  {
    id: "sil-1",
    deck: "silence",
    line: "Ask a real question, then hold ten seconds of quiet on purpose.",
    hint: "Count on your fingers if you must.",
  },
  {
    id: "sil-2",
    deck: "silence",
    line: "State a price. Stay silent until they speak.",
    hint: "Softeners unsay the number.",
  },
  {
    id: "sil-3",
    deck: "silence",
    line: "They finish. You wait five seconds before you answer.",
    hint: "People often have a second sentence.",
  },
  {
    id: "sil-4",
    deck: "silence",
    line: "You want to fill. Name that urge out loud, then return to quiet.",
    hint: "The urge is the drill.",
  },
  {
    id: "sil-5",
    deck: "silence",
    line: "Sit with someone and say nothing for thirty seconds. Then ask how that was.",
    hint: "Consent first if they are live.",
  },
  {
    id: "sil-6",
    deck: "silence",
    line: "After you say no, hold the silence.",
    hint: "Explanation is often a reopen.",
  },
  {
    id: "ex-1",
    deck: "exit",
    line: "End a meeting that has started circling. Name the next step or that there is none.",
    hint: "I am going to stop here.",
  },
  {
    id: "ex-2",
    deck: "exit",
    line: "Leave a party by saying goodbye.",
    hint: "I am heading out. Thank you.",
  },
  {
    id: "ex-3",
    deck: "exit",
    line: "A pitch is wrong for you. Say so clearly and leave.",
    hint: "“It’s a no for me. Thank you.”",
  },
  {
    id: "ex-4",
    deck: "exit",
    line: "A conversation turned cruel. Leave in one sentence.",
    hint: "I am done with this.",
  },
  {
    id: "ex-5",
    deck: "exit",
    line: "You have said the true thing twice. Now leave.",
    hint: "Twice is enough.",
  },
  {
    id: "ex-6",
    deck: "exit",
    line: "They want you to stay until they feel better, and you have to go. Leave kindly and clearly.",
    hint: "Say when you can talk again.",
  },
  {
    id: "pr-1",
    deck: "praise",
    line: "Praise one specific act you saw.",
    hint: "You stayed for the hard part.",
  },
  {
    id: "pr-2",
    deck: "praise",
    line: "Thank someone for a cost they paid that usually goes unseen.",
    hint: "Name the cost.",
  },
  {
    id: "pr-3",
    deck: "praise",
    line: "Thank someone for a time they turned you down and it helped.",
    hint: "A good no is a gift.",
  },
  {
    id: "pr-4",
    deck: "praise",
    line: "Tell a quiet worker what they did that made the room work.",
    hint: "Public only if they want public.",
  },
  {
    id: "pr-5",
    deck: "praise",
    line: "Praise without a “but.” Stop at the good sentence.",
    hint: "The but is a take-back.",
  },
  {
    id: "pr-6",
    deck: "praise",
    line: "Repeat praise you heard about someone, to them, with the source.",
    hint: "Third-hand light, named.",
  },
];

export function cardsInDeck(deck: SpeechDeckId) {
  return SPEECH_CARDS.filter((c) => c.deck === deck);
}
