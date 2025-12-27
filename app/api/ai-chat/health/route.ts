import { NextResponse } from "next/server"

export async function GET() {
  const key = process.env.OPENAI_API_KEY
  if (!key) {
    return NextResponse.json({ ok: false, error: "OPENAI_API_KEY not configured" }, { status: 200 })
  }
  return NextResponse.json({ ok: true }, { status: 200 })
}
