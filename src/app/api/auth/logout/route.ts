import { NextResponse } from "next/server";
import {
  JWT_COOKIE_NAME,
  MSISDN_COOKIE_NAME,
} from "@/lib/server/teletok-config";

export async function POST() {
  const res = NextResponse.json({ success: true, authenticated: false });
  res.cookies.set(JWT_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  res.cookies.set(MSISDN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
