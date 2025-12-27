"use client"

import { useState, useRef } from "react"

export function VoiceInput({ onText }: { onText: (text: string) => void }) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const [recording, setRecording] = useState(false)

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const recorder = new MediaRecorder(stream)

    recorder.ondataavailable = (e) => chunksRef.current.push(e.data)

    recorder.onstop = async () => {
      const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" })
      chunksRef.current = []

      const formData = new FormData()
      formData.append("file", audioBlob, "audio.webm")

      const res = await fetch("/api/whisper", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()
      onText(data.text)
    }

    recorder.start()
    mediaRecorderRef.current = recorder
    setRecording(true)
  }

  const stopRecording = () => {
    mediaRecorderRef.current?.stop()
    setRecording(false)
  }

  return (
    <button
      onClick={recording ? stopRecording : startRecording}
      className="rounded-lg border px-4 py-2"
    >
      {recording ? "Stop Recording" : "Speak"}
    </button>
  )
}
