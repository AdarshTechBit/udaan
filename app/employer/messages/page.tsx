"use client"

import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Send, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock conversations for demo
const MOCK_CONVERSATIONS = [
  {
    id: "1",
    workerName: "Ravi Kumar",
    jobType: "Electrician",
    lastMessage: "Yes, I can start tomorrow",
    timestamp: "1 hour ago",
    unread: true,
  },
  {
    id: "2",
    workerName: "Sunita Devi",
    jobType: "Household Work",
    lastMessage: "What time should I come?",
    timestamp: "3 hours ago",
    unread: false,
  },
]

const MOCK_MESSAGES = [
  { id: "1", sender: "employer", text: "Hello! Thank you for applying.", timestamp: "9:30 AM" },
  { id: "2", sender: "worker", text: "Thank you. I am available to start.", timestamp: "9:45 AM" },
  { id: "3", sender: "employer", text: "Great! Can you come tomorrow at 8 AM?", timestamp: "10:00 AM" },
  { id: "4", sender: "worker", text: "Yes, I can start tomorrow", timestamp: "10:15 AM" },
]

function EmployerMessagesContent() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messageText, setMessageText] = useState("")

  const handleSendMessage = () => {
    if (!messageText.trim()) return
    console.log("[v0] Sending message:", messageText)
    setMessageText("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="container mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6">
          <Link
            href="/employer/dashboard"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>

        <h1 className="mb-6 text-3xl font-bold">Messages</h1>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Conversations List */}
          <div className="md:col-span-1">
            <Card className="border-border">
              <CardContent className="p-0">
                {MOCK_CONVERSATIONS.length === 0 ? (
                  <div className="p-6 text-center text-sm text-muted-foreground">No messages yet</div>
                ) : (
                  <div className="divide-y divide-border">
                    {MOCK_CONVERSATIONS.map((conv) => (
                      <button
                        key={conv.id}
                        onClick={() => setSelectedConversation(conv.id)}
                        className={`w-full p-4 text-left transition-colors hover:bg-muted ${
                          selectedConversation === conv.id ? "bg-muted" : ""
                        }`}
                      >
                        <div className="mb-1 flex items-start justify-between">
                          <h3 className="font-semibold">{conv.workerName}</h3>
                          {conv.unread && <div className="h-2 w-2 rounded-full bg-primary" />}
                        </div>
                        <p className="mb-1 text-xs text-muted-foreground">{conv.jobType}</p>
                        <p className="truncate text-sm text-muted-foreground">{conv.lastMessage}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{conv.timestamp}</p>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="md:col-span-2">
            <Card className="border-border">
              <CardContent className="p-0">
                {selectedConversation ? (
                  <div className="flex h-[600px] flex-col">
                    {/* Chat Header */}
                    <div className="border-b border-border p-4">
                      <h3 className="font-semibold">
                        {MOCK_CONVERSATIONS.find((c) => c.id === selectedConversation)?.workerName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {MOCK_CONVERSATIONS.find((c) => c.id === selectedConversation)?.jobType}
                      </p>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 space-y-4 overflow-y-auto p-4">
                      {MOCK_MESSAGES.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.sender === "employer" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg p-3 ${
                              msg.sender === "employer" ? "bg-primary text-primary-foreground" : "bg-muted"
                            }`}
                          >
                            <p className="text-sm">{msg.text}</p>
                            <p
                              className={`mt-1 text-xs ${msg.sender === "employer" ? "opacity-80" : "text-muted-foreground"}`}
                            >
                              {msg.timestamp}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Message Input */}
                    <div className="border-t border-border p-4">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Type your message..."
                          value={messageText}
                          onChange={(e) => setMessageText(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                          className="h-11"
                        />
                        <Button onClick={handleSendMessage} size="icon" className="h-11 w-11">
                          <Send className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-[600px] items-center justify-center text-sm text-muted-foreground">
                    Select a conversation to start chatting
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function EmployerMessagesPage() {
  return (
    <AuthGuard requiredRole="employer">
      <EmployerMessagesContent />
    </AuthGuard>
  )
}
