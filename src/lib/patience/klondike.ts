/** Klondike, the card game most people call Solitaire. In Britain its name is Patience. */

/** r runs from 1 (ace) to 13 (king). Suits 1 and 2 are red. */
export type Card = { r: number; s: number };
export type Pile = { card: Card; up: boolean }[];
export type Table = { stock: Card[]; waste: Card[]; founds: number[]; tabs: Pile[]; moves: number };
export type From = { pile: "waste" } | { pile: "found"; s: number } | { pile: "tab"; col: number; at: number };

export const SUITS = ["♠\uFE0E", "♥\uFE0E", "♦\uFE0E", "♣\uFE0E"];
export const SUIT_NAMES = ["spades", "hearts", "diamonds", "clubs"];
export const rank = (r: number) => ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"][r];
export const rankName = (r: number) =>
  ({ 1: "ace", 11: "jack", 12: "queen", 13: "king" } as Record<number, string>)[r] ?? String(r);
export const isRed = (c: Card) => c.s === 1 || c.s === 2;

export function dealTable(): Table {
  const deck: Card[] = [];
  for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) deck.push({ r, s });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const tabs = Array.from({ length: 7 }, (_, c) =>
    deck.splice(0, c + 1).map((card, i) => ({ card, up: i === c })),
  );
  return { stock: deck, waste: [], founds: [0, 0, 0, 0], tabs, moves: 0 };
}

const copy = (t: Table): Table => ({
  ...t,
  stock: [...t.stock],
  waste: [...t.waste],
  founds: [...t.founds],
  tabs: t.tabs.map((p) => [...p]),
});

/** Turn over the next cards, or start the pile again when it is empty. */
export function draw(t: Table, n: number): Table | null {
  if (!t.stock.length && !t.waste.length) return null;
  const next = copy(t);
  if (!next.stock.length) {
    next.stock = next.waste.reverse();
    next.waste = [];
  } else {
    for (let i = 0; i < n && next.stock.length; i++) next.waste.push(next.stock.shift()!);
  }
  next.moves++;
  return next;
}

function lift(t: Table, from: From): Card[] {
  if (from.pile === "waste") return t.waste.slice(-1);
  if (from.pile === "found") return t.founds[from.s] ? [{ r: t.founds[from.s], s: from.s }] : [];
  const pile = t.tabs[from.col].slice(from.at);
  return pile.length && pile.every((c) => c.up) ? pile.map((c) => c.card) : [];
}

function remove(t: Table, from: From) {
  if (from.pile === "waste") t.waste.pop();
  else if (from.pile === "found") t.founds[from.s]--;
  else {
    const pile = t.tabs[from.col];
    pile.length = from.at;
    if (pile.length) pile[pile.length - 1] = { ...pile[pile.length - 1], up: true };
  }
}

/** Move a tapped card to the best place that will take it: the top piles, then a column, then an empty column. */
export function send(t: Table, from: From, columnsOnly = false): Table | null {
  const cards = lift(t, from);
  if (!cards.length) return null;
  const [first] = cards;
  if (!columnsOnly && from.pile !== "found" && cards.length === 1 && t.founds[first.s] === first.r - 1) {
    const next = copy(t);
    remove(next, from);
    next.founds[first.s]++;
    next.moves++;
    return next;
  }
  const own = from.pile === "tab" ? from.col : -1;
  let to = t.tabs.findIndex((p, i) => {
    const last = p[p.length - 1];
    return i !== own && last?.up && last.card.r === first.r + 1 && isRed(last.card) !== isRed(first);
  });
  // A king already at the bottom of its column gains nothing from an empty one.
  if (to < 0 && first.r === 13 && !(from.pile === "tab" && from.at === 0)) to = t.tabs.findIndex((p) => !p.length);
  if (to < 0) return null;
  const next = copy(t);
  remove(next, from);
  next.tabs[to].push(...cards.map((card) => ({ card, up: true })));
  next.moves++;
  return next;
}

export const isWon = (t: Table) => t.founds.every((n) => n === 13);

/** Nothing is hidden any more, so the rest plays itself. */
export const canFinish = (t: Table) =>
  !isWon(t) && !t.stock.length && t.waste.length < 2 && t.tabs.every((p) => p.every((c) => c.up));

export function finish(t: Table): Table {
  let now = t;
  for (let moved = true; moved; ) {
    moved = false;
    const spots: From[] = [
      { pile: "waste" },
      ...now.tabs.map((p, col): From => ({ pile: "tab", col, at: Math.max(0, p.length - 1) })),
    ];
    for (const from of spots) {
      const [card] = lift(now, from);
      if (!card || now.founds[card.s] !== card.r - 1) continue;
      now = send(now, from) ?? now;
      moved = true;
      break;
    }
  }
  return now;
}
