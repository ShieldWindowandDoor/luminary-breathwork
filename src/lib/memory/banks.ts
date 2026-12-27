export const WORDS = [
  "river", "lamp", "oak", "coin", "steam", "bridge", "wool", "gate",
  "ember", "salt", "drum", "pearl", "moss", "key", "linen", "thorn",
  "harbor", "flint", "dove", "clay", "mirror", "wheat", "anchor", "veil",
  "cedar", "ink", "stone", "honey", "path", "bell", "shore", "grain",
];

export const FIRST = [
  "Ava", "Noah", "Maya", "Eli", "Sofia", "Owen", "Lila", "Kai",
  "Nora", "Jules", "Ivy", "Theo", "Rosa", "Leo", "Nina", "Asher",
  "Mira", "Jonah", "Priya", "Dean", "Hana", "Omar", "Sable", "Rex",
  "Cora", "Nico", "Amara", "Felix", "June", "Rafi", "Eden", "Cole",
  "Tessa", "Hugo", "Anika", "Miles", "Willa", "Soren", "Bea", "Ilan",
  "Kira", "Pavel", "Noor", "Seth", "Lara", "Yusef", "Greta", "Arlo",
  "Suki", "Dario", "Ines", "Malik", "Freya", "Ezra", "Nia", "Quinn",
  "Zara", "Luca", "Mei", "Bruno", "Ada", "Kenji", "Ruth", "Tomas",
  "Elsa", "Ibrahim", "Pia", "Gavin", "Yara", "Nolan", "Imani", "Reid",
];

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

export const FACES = [
  "/memory/faces/01.jpg",
  "/memory/faces/02.jpg",
  "/memory/faces/03.jpg",
  "/memory/faces/04.jpg",
  "/memory/faces/05.jpg",
  "/memory/faces/07.jpg",
  "/memory/faces/08.jpg",
  ...Array.from({ length: 89 }, (_, i) => `/memory/faces/${String(i + 20).padStart(2, "0")}.jpg`),
];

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

export function letters(n: number) {
  const A = "BCDFGHKLMNPRSTVW";
  return Array.from({ length: n }, () => A[Math.floor(Math.random() * A.length)]);
}

export type Person = { id: string; first: string; last: string; photo: string };

export function people(n: number): Person[] {
  const firsts = pick(FIRST, n);
  const lasts = pick(LAST, n);
  const photos = pick(FACES, n);
  return firsts.map((first, i) => ({
    id: `${first}-${lasts[i]}`,
    first,
    last: lasts[i],
    photo: photos[i],
  }));
}
