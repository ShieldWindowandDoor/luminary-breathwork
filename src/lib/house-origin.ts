export const HOUSE_ORIGIN =
  process.env.NEXT_PUBLIC_HOUSE_ORIGIN || "https://app.luminaries.love";

export function houseHost() {
  try {
    return new URL(HOUSE_ORIGIN).host;
  } catch {
    return "app.luminaries.love";
  }
}

export function shouldRedirectBreathworkSubdomain(requestHost: string) {
  if (process.env.HOUSE_REDIRECT !== "1") return false;
  const host = requestHost.split(":")[0];
  return host === "breathwork.luminaries.love" && host !== houseHost();
}
