"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { VoiceInput } from "@/components/VoiceInput"

type Msg = { role: "user" | "assistant"; content: string }

export default function AIHomeWidget() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi — I'm Udaan Assistant. Ask about finding work, hiring, or request a profile review. (Requires OPENAI_API_KEY)" },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
    const [ttsLang, setTtsLang] = useState<"en-IN" | "hi-IN">("en-IN")
    const [aiHealthy, setAiHealthy] = useState<boolean | null>(null)
    const [lastReply, setLastReply] = useState<string | null>(null)
    const [recognizing, setRecognizing] = useState(false)

    // check health on mount
    React.useEffect(() => {
      let mounted = true
      fetch("/api/ai-chat/health")
        .then((r) => r.json())
        .then((d) => {
          if (!mounted) return
          setAiHealthy(Boolean(d?.ok))
        })
        .catch(() => setAiHealthy(false))
      return () => { mounted = false }
    }, [])

  const speakText = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return
    try {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = ttsLang
      window.speechSynthesis.speak(u)
    } catch (e) {
      console.error("TTS failed", e)
    }
  }

  // Local fallback responder when AI backend is not available
  const fallbackResponder = (text: string) => {
    const q = text.toLowerCase()
    if (q.includes("hello") || q.includes("hi")) return "Hello — I can help you find jobs or review profiles. Say 'find work' or 'review my profile'."
    if (q.includes("find") && q.includes("work")) return "To find work: open Find Jobs, choose a category, and contact employers listed. Make sure your profile lists skills and availability."
    if (q.includes("review") || q.includes("analy")) return "I can't run a full AI review offline, but you can go to your profile and add 2-3 key skills, years of experience, and a reasonable wage expectation."
    if (q.includes("strength") || q.includes("skill")) return "Highlight 2-3 skills and any experience examples."
    return "Sorry, I don't understand fully offline. Try 'find work' or 'review my profile'."
  }

  // Web Speech API recognition fallback (client-only)
  const startRecognition = () => {
    if (typeof window === "undefined") return
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      const msg = "SpeechRecognition not supported in this browser."
      setLastReply(msg)
      speakText(msg)
      return
    }

    const rec = new SpeechRecognition()
    rec.lang = ttsLang
    rec.interimResults = false
    rec.maxAlternatives = 1
    rec.onstart = () => setRecognizing(true)
    rec.onend = () => setRecognizing(false)
    rec.onerror = (e: any) => {
      console.error("Recognition error", e)
      setRecognizing(false)
      const msg = "Speech recognition error"
      setLastReply(msg)
      speakText(msg)
    }
    rec.onresult = (ev: any) => {
      const t = ev.results[0][0].transcript
      setMessages((m) => [...m, { role: "user", content: t }])
      const reply = fallbackResponder(t)
      setLastReply(reply)
      speakText(reply)
    }
    rec.start()
  }

  const send = async (text: string) => {
    if (!text) return
    const userMsg: Msg = { role: "user", content: text }
    setMessages((m) => [...m, userMsg])
    setInput("")
    setLoading(true)

      try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      })

      const data = await res.json()
      if (!res.ok) {
        const errMsg = data?.error || "Server error"
        // show error visually and speak it
        setMessages((m) => [...m, { role: "assistant", content: `Error: ${errMsg}` }])
        speakText(`Error: ${errMsg}`)
          setLastReply(`Error: ${errMsg}`)
      } else {
        const reply = data?.reply || "(no reply)"
        // Do not append assistant text to visible messages to keep voice-only reply preference
        speakText(reply)
          setLastReply(reply)
      }
    } catch (err: any) {
      const msg = `Request failed: ${err?.message || String(err)}`
      setMessages((m) => [...m, { role: "assistant", content: msg }])
      speakText(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim()) return
    send(input.trim())
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[360px] md:w-[460px]">
      <div className="rounded-lg border border-border bg-background p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-base font-semibold">Udaan Assistant</div>
            <div className="flex items-center gap-2">
              <div className="text-sm text-muted-foreground">Real AI (requires OPENAI_API_KEY)</div>
              <select
                value={ttsLang}
                onChange={(e) => setTtsLang(e.target.value as any)}
                className="rounded border px-2 py-1 text-sm"
                aria-label="TTS language"
              >
                <option value="en-IN">English (IN)</option>
                <option value="hi-IN">Hindi (IN)</option>
              </select>
            </div>
        </div>

        <div className="max-h-72 overflow-auto space-y-2 mb-4">
          {/* Show only user messages; assistant replies are voice-only */}
          {messages.filter(m=>m.role==="user").map((m, i) => (
            <div key={i} className={`rounded px-3 py-2 bg-primary/10 self-end`}>
              <div className="text-sm">{m.content}</div>
            </div>
          ))}
        </div>

        {aiHealthy === false && (
          <div className="mb-2 rounded border border-red-200 bg-red-50 p-2 text-sm text-red-700">
            AI not configured — set OPENAI_API_KEY in .env.local and restart the dev server.
          </div>
        )}

        <div className="flex items-center gap-2">
          <VoiceInput onText={(t)=> send(t)} />
          <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
            <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask the assistant..." />
            <Button type="submit" className="w-28" disabled={loading}>{loading ? "..." : "Send"}</Button>
          </form>
        </div>
        {lastReply && (
          <div className="mt-2 text-sm text-muted-foreground">Last reply: {lastReply}</div>
        )}
      </div>
    </div>
  )
}
