"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { VoiceInput } from "@/components/VoiceInput"

type Profile = {
  name?: string
  village?: string
  experienceYears?: string
  expectedWage?: string
  skills?: string[]
}

function parseExperience(exp: string | undefined) {
  switch (exp) {
    case "0":
      return 0
    case "1":
      return 1.5
    case "2":
      return 3.5
    case "5":
      return 7.5
    case "10":
      return 12
    default:
      return 0
  }
}

function analyzeProfile(profile: Profile) {
  const skillsCount = (profile.skills || []).length
  const exp = parseExperience(profile.experienceYears)
  const wage = Number(profile.expectedWage || 0)

  // Simple heuristic scoring
  let score = Math.min(100, skillsCount * 18 + exp * 6)
  if (wage && wage < 300) score += 4
  if (skillsCount >= 3) score += 6
  score = Math.round(Math.max(30, Math.min(100, score)))

  const strengths: string[] = []
  const weaknesses: string[] = []

  if (skillsCount >= 3) strengths.push("Diverse skill set")
  if (exp >= 5) strengths.push("Experienced worker")
  if (wage && wage < 400) strengths.push("Cost-effective")

  if (skillsCount === 0) weaknesses.push("No skills listed")
  if (exp < 1) weaknesses.push("Limited experience")
  if (wage && wage > 1000) weaknesses.push("Expectations might be high")

  const recommendation = strengths.length
    ? `Recommend highlighting: ${strengths.join(", ")}.` 
    : `Suggest adding clear skill details and experience examples.`

  const summary = `Profile score: ${score}/100. ${strengths.length ? "Strengths: " + strengths.join(", ") + "." : ""} ${weaknesses.length ? "Areas to improve: " + weaknesses.join(", ") + "." : ""} ${recommendation}`

  return { score, strengths, weaknesses, recommendation, summary }
}

export function AIChatWidget({ profile }: { profile?: Profile }) {
  const [messages, setMessages] = useState<Array<{ from: "user" | "bot"; text: string }>>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [ttsLang, setTtsLang] = useState<"en-IN" | "hi-IN">("en-IN")
  const [aiHealthy, setAiHealthy] = useState<boolean | null>(null)

  React.useEffect(() => {
    let mounted = true
    fetch("/api/ai-chat/health")
      .then((r) => r.json())
      .then((d) => { if (mounted) setAiHealthy(Boolean(d?.ok)) })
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

  const sendMessage = async (text: string) => {
    if (!text) return
    setMessages((m) => [...m, { from: "user", text }])
    setInput("")
    setLoading(true)

    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 600))

    // Simple command parsing: if user asks for analysis, run analyzer
    const q = text.toLowerCase()
    let reply = "Sorry, I couldn't understand. Ask me to 'analyze profile' or ask specific questions."

    if (q.includes("analy") || q.includes("review") || q.includes("evaluate")) {
      const res = analyzeProfile(profile || {})
      reply = res.summary
    } else if (q.includes("strength") || q.includes("skill")) {
      const res = analyzeProfile(profile || {})
      reply = res.strengths.length ? `Strengths: ${res.strengths.join(", ")}` : "No notable strengths found."
    } else if (q.includes("weak") || q.includes("improv")) {
      const res = analyzeProfile(profile || {})
      reply = res.weaknesses.length ? `Areas to improve: ${res.weaknesses.join(", ")}` : "No weaknesses detected."
    } else if (q.includes("score")) {
      const res = analyzeProfile(profile || {})
      reply = `Estimated skill score: ${res.score}/100.`
    } else {
      // fallback: provide a short analysis
      const res = analyzeProfile(profile || {})
      reply = `Quick summary: ${res.summary}`
    }

    // Do not show bot reply textically — speak it instead (voice-only reply)
    speakText(reply)
    setMessages((m) => [...m, { from: "bot", text: "(voice reply played)" }])
    setLoading(false)
  }

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input) return
    sendMessage(input)
  }

  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold">AI Skill Analyzer</h3>
        <div className="flex items-center gap-2">
          <small className="text-xs text-muted-foreground">Synthetic preview (client-side)</small>
          <select value={ttsLang} onChange={(e)=>setTtsLang(e.target.value as any)} className="rounded border px-2 py-1 text-sm">
            <option value="en-IN">English (IN)</option>
            <option value="hi-IN">Hindi (IN)</option>
          </select>
        </div>
      </div>
      {aiHealthy === false && (
        <div className="mb-2 rounded border border-red-200 bg-red-50 p-2 text-sm text-red-700">
          AI not configured — set OPENAI_API_KEY in .env.local and restart the dev server.
        </div>
      )}

      <div className="mb-4 rounded-lg border border-border bg-muted p-4">
        <div className="max-h-48 overflow-auto space-y-3">
          {messages.length === 0 && <p className="text-sm text-muted-foreground">Ask me to "analyze profile" to get a summary.</p>}
          {messages.map((m, i) => (
            <div key={i} className={`rounded-md p-2 ${m.from === "bot" ? "bg-white" : "bg-primary/10 self-end"}`}>
              <div className="text-sm">{m.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <VoiceInput onText={(t)=> sendMessage(t)} />
        <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
          <Input placeholder="Type: analyze profile / strengths / weaknesses / score" value={input} onChange={(e) => setInput(e.target.value)} />
          <Button type="submit" disabled={loading}>{loading ? "Analyzing..." : "Send"}</Button>
        </form>
      </div>
    </div>
  )
}

export default AIChatWidget
