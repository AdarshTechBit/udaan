import { NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const audioFile = formData.get("file") as File

    if (!audioFile) {
      return NextResponse.json({ error: "No audio file" }, { status: 400 })
    }

    // Convert uploaded File to a Blob/Buffer and forward to OpenAI transcription endpoint
    const arrayBuffer = await audioFile.arrayBuffer()

    const forwardForm = new FormData()
    // Create a Blob with proper mime type and filename
    const blob = new Blob([arrayBuffer], { type: audioFile.type || "audio/webm" })
    // @ts-ignore - filename accepted by fetch FormData
    forwardForm.append("file", blob, audioFile.name || "audio.webm")
    forwardForm.append("model", "whisper-1")

    const r = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: forwardForm as unknown as BodyInit,
    })

    if (!r.ok) {
      const txt = await r.text()
      console.error("OpenAI transcription error:", txt)
      return NextResponse.json({ error: "Transcription failed" }, { status: 502 })
    }

    const data = await r.json()
    return NextResponse.json({ text: data.text })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Whisper failed" }, { status: 500 })
  }
}
