export const WORDS = [
  "river", "lamp", "oak", "coin", "steam", "bridge", "wool", "gate",
  "ember", "salt", "drum", "pearl", "moss", "key", "linen", "thorn",
  "harbor", "flint", "dove", "clay", "mirror", "wheat", "anchor", "veil",
  "cedar", "ink", "stone", "honey", "path", "bell", "shore", "grain",
  "lantern", "hearth", "wick", "crown", "window", "dawn", "moon", "halo",
  "chalk", "copper", "basin", "ridge", "frost", "maple", "quartz", "loom",
  "cinder", "plank", "sail", "kettle", "pine", "ash", "grove", "meadow",
];

export const FIRST_WOMEN = [
  "Ava", "Maya", "Sofia", "Lila", "Nora", "Ivy", "Rosa", "Nina",
  "Mira", "Priya", "Hana", "Cora", "Amara", "June", "Tessa", "Anika",
  "Willa", "Bea", "Kira", "Lara", "Greta", "Suki", "Ines", "Freya",
  "Nia", "Zara", "Mei", "Ada", "Ruth", "Elsa", "Pia", "Yara", "Imani",
];

export const FIRST_MEN = [
  "Noah", "Eli", "Owen", "Theo", "Leo", "Asher", "Jonah", "Dean",
  "Omar", "Felix", "Cole", "Hugo", "Miles", "Soren", "Ilan", "Pavel",
  "Seth", "Yusef", "Arlo", "Dario", "Malik", "Ezra", "Bruno", "Kenji",
  "Tomas", "Ibrahim", "Gavin", "Nolan", "Reid", "Rafi", "Rex",
];

/** @deprecated Use FIRST_WOMEN / FIRST_MEN so names match faces. */
export const FIRST = [...FIRST_WOMEN, ...FIRST_MEN];

export const LAST = [
  "Hale", "Cho", "Reed", "Vargas", "Quinn", "Sato", "Berg", "Diaz",
  "Shaw", "Okeke", "Frost", "Patel", "Moss", "Klein", "Ortega", "Wade",
  "Lang", "Nunez", "Kaur", "Bishop", "Alvarez", "Park", "Okafor", "Voss",
  "Mehta", "Brennan", "Ibarra", "Ng", "Kline", "Duarte", "Hassan", "Pike",
  "Solano", "Yamada", "Kessler", "Bello", "Hart", "Rahman", "Costa", "Bloom",
  "Adeyemi", "Lind", "Romero", "Singh", "Keller", "Mwangi", "Blair", "Cruz",
  "Hofmann", "Ito", "Navarro", "Brooks", "Farouk", "Steele", "Gomes", "Weiss",
  "Tran", "Olsen", "Moreau", "Grant", "Chavez", "Novak", "Adebayo", "West",
];

function face(id: string) {
  return `/memory/faces/${id}.jpg`;
}

export const FACES_WOMEN = [
  "02", "04", "05", "07", "20", "23", "24", "26", "28", "30", "33", "34",
  "38", "40", "41", "42", "43", "46", "47", "48", "49", "53", "54", "56",
  "62", "70", "73", "76", "78", "81", "84", "87", "88", "89", "95", "98",
  "102", "103", "107", "108",
].map(face);

export const FACES_MEN = [
  "01", "03", "08", "21", "22", "25", "27", "29", "31", "32", "35", "36",
  "37", "39", "45", "50", "51", "59", "60", "67", "71", "77", "79", "80",
  "82", "85", "86", "93", "99",
].map(face);

export const FACES = [...FACES_WOMEN, ...FACES_MEN];

export function pick<T>(list: T[], n: number): T[] {
  const copy = [...list];
  const out: T[] = [];
  while (out.length < n && copy.length) {
    const i = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(i, 1)[0]);
  }
  return out;
}

export function digits(n: number) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
}

const LETTERS = [..."BCDFGHKLMNPRSTVW"];

export const NBACK_MATCHES = 6;

/** 20 scored letters after the lead-in, with exactly NBACK_MATCHES repeats n steps back. */
export function nbackStream(n: number): string[] {
  const total = 20 + n;
  const repeats = new Set(
    pick(Array.from({ length: total - n }, (_, i) => i + n), NBACK_MATCHES)
  );
  const out: string[] = [];
  for (let i = 0; i < total; i++) {
    out.push(
      repeats.has(i) ? out[i - n] : pick(LETTERS.filter((l) => l !== out[i - n]), 1)[0]
    );
  }
  return out;
}

export type Person = { id: string; first: string; last: string; photo: string };

function pack(
  firsts: string[],
  photos: string[],
  lasts: string[],
  offset: number
): Person[] {
  return firsts.map((first, i) => ({
    id: `${first}-${lasts[offset + i]}`,
    first,
    last: lasts[offset + i],
    photo: photos[i],
  }));
}

export type Who = "both" | "women" | "men";

/** Each face gets a first name of the same gender. "both" is an even mix. */
export function people(n: number, who: Who = "both"): Person[] {
  const nWomen =
    who === "women" ? n : who === "men" ? 0 : Math.floor(n / 2) + (n % 2 && Math.random() < 0.5 ? 1 : 0);
  const nMen = n - nWomen;
  const lasts = pick(LAST, n);
  const women = pack(pick(FIRST_WOMEN, nWomen), pick(FACES_WOMEN, nWomen), lasts, 0);
  const men = pack(pick(FIRST_MEN, nMen), pick(FACES_MEN, nMen), lasts, nWomen);
  return pick([...women, ...men], n);
}

export const isWoman = (p: Person) => FACES_WOMEN.includes(p.photo);
