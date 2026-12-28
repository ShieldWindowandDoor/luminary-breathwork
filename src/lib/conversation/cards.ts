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
  { id: "praise", name: "Praise", line: "Specific, not fog." },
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
    hint: "Do not defend in the minute.",
  },
  {
    id: "ask-3",
    deck: "asking",
    line: "Ask for a price in writing. Do not fill the silence after you ask.",
    hint: "The writing is the ask.",
  },
  {
    id: "ask-4",
    deck: "asking",
    line: "Ask to reschedule something you already agreed to, without a speech.",
    hint: "New time. No biography.",
  },
  {
    id: "ask-5",
    deck: "asking",
    line: "Ask for the real deadline, not the polite one.",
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
    hint: "Unclear, not “if it’s good.”",
  },
  {
    id: "ask-8",
    deck: "asking",
    line: "Ask to be paid on a date. Repeat the date once. Stop.",
    hint: "No apology for the number.",
  },
  {
    id: "ask-9",
    deck: "asking",
    line: "Ask a quiet person in a group what they think, then give them the floor.",
    hint: "Do not answer for them.",
  },
  {
    id: "ask-10",
    deck: "asking",
    line: "Ask for help carrying something. Accept a no without a joke.",
    hint: "The joke is a second ask.",
  },
  {
    id: "sell-1",
    deck: "selling",
    line: "Name the thing. Name who it is for. Stop. Do not add a second pitch.",
    hint: "One sentence each.",
  },
  {
    id: "sell-2",
    deck: "selling",
    line: "A person says “I’ll think about it.” Answer in one sentence, then wait.",
    hint: "Do not stack bonuses.",
  },
  {
    id: "sell-3",
    deck: "selling",
    line: "Describe the cost of not doing the thing, without threatening them.",
    hint: "Fact, not fear theater.",
  },
  {
    id: "sell-4",
    deck: "selling",
    line: "Offer a small next step, not the whole deal.",
    hint: "A call, a page, a date.",
  },
  {
    id: "sell-5",
    deck: "selling",
    line: "A person says it is too expensive. Repeat the price. Do not apologize for it.",
    hint: "The number can stand.",
  },
  {
    id: "sell-6",
    deck: "selling",
    line: "Say who should not buy this. Mean it.",
    hint: "If everyone is the customer, no one is.",
  },
  {
    id: "sell-7",
    deck: "selling",
    line: "Name one thing the offer does not do.",
    hint: "Honesty is part of the sell.",
  },
  {
    id: "sell-8",
    deck: "selling",
    line: "Close by asking if they want it. Then silence.",
    hint: "Yes and no are both finishes.",
  },
  {
    id: "sell-9",
    deck: "selling",
    line: "A friend asks for a discount because they are a friend. Answer in one line.",
    hint: "Friendship is not a coupon unless you said it is.",
  },
  {
    id: "sell-10",
    deck: "selling",
    line: "Walk away from an offer that would be bad for them. Say why in one sentence.",
    hint: "Not selling is still speech.",
  },
  {
    id: "bnd-1",
    deck: "boundaries",
    line: "Say no to a plan you do not want, and offer nothing else.",
    hint: "No replacement required.",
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
    line: "A relative asks for money. You will not give it. Say so.",
    hint: "No lecture on their life.",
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
    hint: "That one is not funny to me.",
  },
  {
    id: "bnd-7",
    deck: "boundaries",
    line: "Work wants you after hours. You will not. Say the hours you will.",
    hint: "Your calendar, not their emergency.",
  },
  {
    id: "bnd-8",
    deck: "boundaries",
    line: "Someone asks a question you will not answer. Decline the topic.",
    hint: "I do not discuss that.",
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
    hint: "This room does not help you hide harm.",
  },
  {
    id: "lis-1",
    deck: "listening",
    line: "Repeat back the last thing they said, in their words, then stop.",
    hint: "No fix yet.",
  },
  {
    id: "lis-2",
    deck: "listening",
    line: "Ask one question that is not a trap. Wait through the pause.",
    hint: "Curious, not a courtroom.",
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
    line: "Close by saying what you heard, not what you will do.",
    hint: "Unless they asked for a plan.",
  },
  {
    id: "lis-5",
    deck: "listening",
    line: "They trail off. Do not finish the sentence for them.",
    hint: "Count to five.",
  },
  {
    id: "lis-6",
    deck: "listening",
    line: "They tell a story you also lived. Do not top it.",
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
    line: "They contradict themselves. Reflect both lines. Do not catch them.",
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
    line: "They cry. Do not rush a tissue speech. Stay and name that it is hard.",
    hint: "Presence, not a fix.",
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
    line: "You made a joke that landed as a cut. Repair the cut, not the joke’s intent.",
    hint: "Impact, then stop.",
  },
  {
    id: "rep-5",
    deck: "repair",
    line: "You promised and did not do it. Repair without a weather report of your week.",
    hint: "New date or a clean withdrawal.",
  },
  {
    id: "rep-6",
    deck: "repair",
    line: "You told their story to a third person. Repair with them, not the gossip circle.",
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
    line: "They do not accept the apology. You do not argue. One line, then stop.",
    hint: "Forgiveness is not a close.",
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
    line: "State a price. Do not speak until they do.",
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
    line: "After a no, do not explain. Hold the line in silence.",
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
    line: "Leave a party in words, not a vanishing.",
    hint: "I am heading out. Thank you.",
  },
  {
    id: "ex-3",
    deck: "exit",
    line: "A pitch is not for you. Exit without a fake maybe.",
    hint: "No, and I will not think about it.",
  },
  {
    id: "ex-4",
    deck: "exit",
    line: "A conversation turned cruel. Exit. You do not owe a TED talk.",
    hint: "I am done with this.",
  },
  {
    id: "ex-5",
    deck: "exit",
    line: "You have said the true thing twice. Exit instead of a third lap.",
    hint: "Repeating is not more true.",
  },
  {
    id: "ex-6",
    deck: "exit",
    line: "They want you to stay until they feel better. You cannot. Leave kindly and clearly.",
    hint: "Your body is not their regulator.",
  },
  {
    id: "pr-1",
    deck: "praise",
    line: "Praise one specific act you saw, not a personality.",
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
    line: "Praise a no they gave you that helped.",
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
