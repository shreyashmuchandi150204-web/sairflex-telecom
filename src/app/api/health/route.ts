import { NextResponse } from "next/server";

export async function GET() {
  const usesOrigin = Boolean(process.env.TELETOK_ORIGIN?.trim());
  const useDirect = process.env.TELETOK_USE_DIRECT_UPSTREAMS === "true";
  const merchantConfigured = Boolean(
    process.env.RECHARGE_MERCHANT_USER_REF?.trim() &&
      process.env.RECHARGE_MERCHANT_USER_REF.trim() !== "usr_merchant_reference"
  );

  return NextResponse.json(
    {
      ok: true,
      service: "sairflex-telecom",
      mode: useDirect ? "direct-upstream" : usesOrigin ? "teletok-origin" : "unconfigured",
      merchantConfigured,
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
