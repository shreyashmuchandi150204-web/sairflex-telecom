import { NextRequest, NextResponse } from "next/server";
import { JWT_COOKIE_NAME, MSISDN_COOKIE_NAME } from "@/lib/server/teletok-config";

export function proxy(request: NextRequest) {
  const jwt = request.cookies.get(JWT_COOKIE_NAME)?.value;
  const msisdn = request.cookies.get(MSISDN_COOKIE_NAME)?.value;

  if (!jwt || !msisdn) {
    const loginUrl = new URL("/login", request.url);
    const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;
    loginUrl.searchParams.set("next", nextPath);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/portal/:path*"],
};
