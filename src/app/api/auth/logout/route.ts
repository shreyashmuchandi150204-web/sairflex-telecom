import { NextResponse } from "next/server";
import {
  JWT_COOKIE_NAME,
  MSISDN_COOKIE_NAME,
} from "@/lib/server/teletok-config";

export async function POST() {
  const res = NextResponse.json({ success: true, authenticated: false });
  res.cookies.delete(JWT_COOKIE_NAME);
  res.cookies.delete(MSISDN_COOKIE_NAME);
  return res;
}
