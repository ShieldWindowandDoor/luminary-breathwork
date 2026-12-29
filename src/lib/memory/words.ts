import { pick, WORDS } from "./banks";

export type WordKind = "short" | "mixed" | "long";

/** One syllable, easy to picture. */
const SHORT = `
arm axe bag ball band bark barn bat beach bean bear beard bed bee belt bench bike bird blade boat
bone book boot bow bowl box brain branch bread brick broom brush bus cage cake calf cap car card cart
cat cave chain chair cheese chess chest child church claw clock cloud clown coat cork corn couch cow
crab crane cup deer desk dice dish dog doll door dress duck ear egg eye face fan farm fence fern fire
fish flag flame flute foot fork fox frog fruit ghost glass globe glove goat gold goose grape grass ham
hat hawk heart hen hill hook horn horse hose house jar jeans jet juice king kite knee knife knot lamb
lawn leaf leg lime lock log lung map mask milk mint mop mouse mouth mud mug nail neck nest net nose
note nun nurse nut ox paint palm pan park peach pear pen phone pig pill pipe plane plate plum pond
pool pot prince purse queen quilt rain rake ring road robe rock roof rope rose rug sand saw scale
scarf school screw seal seed shark sheep shelf ship shirt shoe skirt skull sled snail snake snow soap
sock soup spade spoon spring square squid stair star stool stove straw street string suit sun swan
sword tail tank tape tent thumb tie toast tongue tooth torch toy train tray tree truck trunk
tube vase vest wall watch wave web whale wheel whip wig wing wolf worm wrench wrist yacht zoo
`
  .split(/\s+/)
  .filter(Boolean);

/** Three or more syllables. Some you can picture, some you cannot. */
const LONG = `
accordion acrobat adventure alligator ambulance amphitheater anatomy anniversary antelope apartment
apology aquarium architect argument artichoke asparagus astronaut avocado bakery ballerina barometer
battery bicycle binoculars biography broccoli buffalo butterfly cafeteria calculator calendar
camera capacity cathedral celebration ceremony champion charity chimpanzee chocolate cinnamon citizen
compassion computer conductor constellation crocodile curiosity democracy detective dictionary
dinosaur director discovery dynamite electrician elephant elevator emerald encyclopedia energy
envelope evidence experiment explanation family festival fertilizer firefighter flamingo formula
furniture galaxy gasoline generator geography gorilla government grasshopper guarantee guitarist
gymnasium hamburger harmonica helicopter hesitation hippopotamus holiday hospital hurricane
hypothesis imagination independence instrument invention invitation kangaroo laboratory
lavender lemonade library lieutenant locomotive macaroni magazine magician mahogany marathon
mathematics medicine melody metaphor microphone microscope minister motorcycle mosquito
mystery navigator negotiation newspaper nightingale obstacle octopus oxygen orchestra origami
overcoat pajamas paradox parachute passenger peninsula peppermint perspective philosophy photograph
pineapple planetarium porcupine potato president probability pyramid radiator raspberry refrigerator
reputation restaurant rhinoceros satellite saxophone secretary semicircle signature skeleton
spaghetti stadium strawberry submarine supermarket symphony tambourine tangerine telephone telescope
television temperature terminal thermometer tomato tornado tricycle trampoline typewriter umbrella
unicorn university vaccination vegetable ventilator veterinarian violin vitamin volcano waterfall
watermelon wilderness xylophone
`
  .split(/\s+/)
  .filter(Boolean);

const BANK: Record<WordKind, string[]> = {
  short: SHORT,
  mixed: [...new Set([...WORDS, ...SHORT, ...LONG])],
  long: LONG,
};

export const drawWords = (kind: WordKind, n: number) => pick(BANK[kind], n);

/** How many single-letter changes turn one word into the other. */
export function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

/** This tests memory, so small spelling slips in longer words still count. */
export function recalled(list: string[], typed: string): Set<string> {
  const words = [...new Set(typed.toLowerCase().split(/[^a-z]+/).filter(Boolean))];
  const exact = new Set(list.filter((w) => words.includes(w) || words.includes(`${w}s`)));
  const spare = words.filter((w) => !exact.has(w) && !exact.has(w.replace(/s$/, "")));
  for (const w of list) {
    if (exact.has(w) || w.length < 6) continue;
    const allowed = w.length >= 9 ? 2 : 1;
    const at = spare.findIndex((s) => distance(s, w) <= allowed);
    if (at >= 0) {
      exact.add(w);
      spare.splice(at, 1);
    }
  }
  return exact;
}
