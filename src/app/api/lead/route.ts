import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !body.email) {
    return NextResponse.json({ ok: false, error: "Missing email" }, { status: 400 });
  }
  // TODO: send to CRM/marketing tool.
  return NextResponse.json({ ok: true });
}


