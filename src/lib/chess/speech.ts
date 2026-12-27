export function speakChess(san: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const text = san
    .replace(/O-O-O/g, "castle queenside")
    .replace(/O-O/g, "castle kingside")
    .replace(/K/g, "king ")
    .replace(/Q/g, "queen ")
    .replace(/R/g, "rook ")
    .replace(/B/g, "bishop ")
    .replace(/N/g, "knight ")
    .replace(/x/g, " takes ")
    .replace(/=/g, " promotes to ")
    .replace(/\+/g, " check")
    .replace(/#/g, " mate")
    .replace(/([a-h])([1-8])/g, "$1 $2 ")
    .replace(/\s+/g, " ")
    .trim();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.95;
  window.speechSynthesis.speak(u);
}

export function normalizeMoveText(raw: string) {
  let t = raw.trim().toLowerCase();
  t = t.replace(/castle queenside|long castle|o-o-o|o o o/g, "O-O-O");
  t = t.replace(/castle kingside|short castle|\bcastle\b|o-o|o o/g, "O-O");
  if (t === "O-O" || t === "O-O-O") return t;
  t = t
    .replace(/knight /g, "N")
    .replace(/king /g, "K")
    .replace(/queen /g, "Q")
    .replace(/rook /g, "R")
    .replace(/bishop /g, "B")
    .replace(/takes |take |capture |to /g, "")
    .replace(/check|mate/g, "")
    .replace(/\s+/g, "");
  return t;
}

export function canListen() {
  return typeof window !== "undefined" && "webkitSpeechRecognition" in window;
}

export function listenOnce(onText: (t: string) => void) {
  const w = window as unknown as {
    webkitSpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      onresult: ((e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void) | null;
      start: () => void;
      stop: () => void;
    };
  };
  if (!w.webkitSpeechRecognition) return null;
  const rec = new w.webkitSpeechRecognition();
  rec.lang = "en-US";
  rec.interimResults = false;
  rec.onresult = (e) => {
    onText(e.results[0]?.[0]?.transcript ?? "");
  };
  rec.start();
  return rec;
}
