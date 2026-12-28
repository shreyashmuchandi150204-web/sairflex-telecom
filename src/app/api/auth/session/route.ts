import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  JWT_COOKIE_NAME,
  MSISDN_COOKIE_NAME,
} from "@/lib/server/teletok-config";

export async function GET() {
  const cookieStore = await cookies();
  const hasToken = Boolean(cookieStore.get(JWT_COOKIE_NAME)?.value);
  const msisdn = cookieStore.get(MSISDN_COOKIE_NAME)?.value || null;

  return NextResponse.json(
    {
      authenticated: hasToken && Boolean(msisdn),
      msisdn: hasToken ? msisdn : null,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
