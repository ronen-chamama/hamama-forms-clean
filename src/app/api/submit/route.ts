import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body?.publicId || !body?.signature) {
      return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
    }

    const url = process.env.SUBMIT_ENDPOINT!;
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const text = await r.text();
    return new NextResponse(text, { status: r.status, headers: { "Content-Type": "application/json" } });
  } catch (e:any) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "proxy error" }, { status: 500 });
  }
}
