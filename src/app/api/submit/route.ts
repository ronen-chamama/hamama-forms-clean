import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body?.publicId || !body?.signature) return NextResponse.json({ ok: false }, { status: 400 });
  return NextResponse.json({ ok: true }, { status: 200 });
}
