import type { NextRequest } from "next/server";

const ROOT = ".luminaries.love";

export function authCookieOptions(hostname?: string) {
  const host = (hostname || "").split(":")[0];
  if (host === "luminaries.love" || host.endsWith(ROOT)) {
    return {
      domain: ROOT,
      path: "/",
      sameSite: "lax" as const,
      secure: true,
    };
  }
  return { path: "/", sameSite: "lax" as const };
}

export function hostFromRequest(request: NextRequest) {
  return (request.headers.get("host") || "").split(":")[0];
}
