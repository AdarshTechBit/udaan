"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"

import { sendMagicLink } from "@/lib/supabase/supabaseService"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Briefcase, Users } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<"email" | "sent" | "role">("email")

  // SEND MAGIC LINK TO EMAIL
  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)

      const { error } = await sendMagicLink(email)
      if (error) throw error

      setStep("sent")
      alert("Magic link sent — check your email to sign in")
    } catch (err: any) {
      alert(err.message || "Failed to send magic link")
    } finally {
      setLoading(false)
    }
  }

  // ROLE SELECTION
  const handleRoleSelection = async (role: "worker" | "employer") => {
    try {
      setLoading(true)

      // store role locally (later you can save to Supabase table)
      localStorage.setItem("udaan_user", JSON.stringify({ email, role }))

      if (role === "worker") {
        router.push("/worker/dashboard")
      } else {
        router.push("/employer/dashboard")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="container mx-auto max-w-md px-4 py-12 md:py-20">
        <Card className="border-border">
            <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome to Udaan</CardTitle>
            <CardDescription>
              {step === "email" && "Enter your email to get started"}
              {step === "sent" && "Check your email for the magic link"}
              {step === "role" && "Choose your role to continue"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {step === "email" && (
              <form onSubmit={handleSendEmail} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 text-base"
                  />
                  <p className="text-xs text-muted-foreground">
                    We'll send you a magic link to sign in
                  </p>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                  {loading ? "Sending..." : "Send Magic Link"}
                </Button>
              </form>
            )}

            {step === "sent" && (
              <div className="space-y-4 text-center">
                <p className="text-sm">A magic link was sent to <strong>{email}</strong>.</p>
                <p className="text-xs text-muted-foreground">Open your email and click the link to sign in.</p>
                <div className="grid gap-2">
                  <Button onClick={() => setStep("role")} size="lg" className="w-full" disabled={loading}>
                    Continue
                  </Button>
                  <Button type="button" variant="ghost" size="sm" className="w-full" onClick={() => setStep("email")}>
                    Edit Email / Resend
                  </Button>
                </div>
              </div>
            )}

            {step === "role" && (
              <div className="space-y-4">
                <p className="text-center text-sm text-muted-foreground">
                  Select how you want to use Udaan
                </p>

                <div className="grid gap-4">
                  <button
                    onClick={() => handleRoleSelection("worker")}
                    disabled={loading}
                    className="group relative overflow-hidden rounded-lg border-2 border-border p-6 text-left transition-all hover:border-primary hover:shadow-md disabled:opacity-50"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Briefcase className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="mb-1 text-lg font-semibold">I'm a Worker</h3>
                        <p className="text-sm text-muted-foreground">Looking for jobs near me</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleRoleSelection("employer")}
                    disabled={loading}
                    className="group relative overflow-hidden rounded-lg border-2 border-border p-6 text-left transition-all hover:border-secondary hover:shadow-md disabled:opacity-50"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 group-hover:bg-secondary group-hover:text-secondary-foreground">
                        <Users className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="mb-1 text-lg font-semibold">I'm an Employer</h3>
                        <p className="text-sm text-muted-foreground">Want to hire local workers</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {step === "email" && (
          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing, you agree to our{" "}
            <a href="/privacy" className="underline hover:text-foreground">
              Privacy Policy
            </a>
          </p>
        )}
      </section>

      <Footer />
    </div>
  )
}