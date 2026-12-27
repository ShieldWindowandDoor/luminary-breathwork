import { NextResponse, type NextRequest } from "next/server";
import { HOUSE_ORIGIN, shouldRedirectBreathworkSubdomain } from "@/lib/house-origin";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  if (shouldRedirectBreathworkSubdomain(host)) {
    const path = request.nextUrl.pathname;
    const dest =
      path === "/" || path === "/app" || path.startsWith("/app/")
        ? `${HOUSE_ORIGIN}/breathwork`
        : `${HOUSE_ORIGIN}${path}`;
    return NextResponse.redirect(dest, 308);
  }
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
