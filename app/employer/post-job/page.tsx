"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Briefcase, Home, Hammer, ShoppingBag, Car, Zap, Wrench, Scissors } from "lucide-react"

const JOB_TYPES = [
  { id: "farming", label: "Farming", icon: Briefcase },
  { id: "construction", label: "Construction", icon: Hammer },
  { id: "household", label: "Household Work", icon: Home },
  { id: "shop", label: "Shop Helper", icon: ShoppingBag },
  { id: "driver", label: "Driver", icon: Car },
  { id: "electrician", label: "Electrician", icon: Zap },
  { id: "plumber", label: "Plumber", icon: Wrench },
  { id: "tailor", label: "Tailor", icon: Scissors },
]

function PostJobContent() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    jobType: "",
    requiredSkills: [] as string[],
    wagePerDay: "",
    location: "",
    durationDays: "",
    description: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const toggleSkill = (skillId: string) => {
    setFormData((prev) => ({
      ...prev,
      requiredSkills: prev.requiredSkills.includes(skillId)
        ? prev.requiredSkills.filter((s) => s !== skillId)
        : [...prev.requiredSkills, skillId],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    console.log("[v0] Job posting data:", formData)

    // Simulate job posting
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Save to localStorage for demo
    const jobsStr = localStorage.getItem("udaan_jobs") || "[]"
    const jobs = JSON.parse(jobsStr)
    const newJob = {
      id: Date.now().toString(),
      ...formData,
      status: "active",
      createdAt: new Date().toISOString(),
      applications: 0,
    }
    localStorage.setItem("udaan_jobs", JSON.stringify([...jobs, newJob]))

    setIsLoading(false)
    router.push("/employer/dashboard")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="container mx-auto max-w-3xl px-4 py-12">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-2xl">Post a New Job</CardTitle>
            <p className="text-sm text-muted-foreground">Share your requirements and reach local workers</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Label>Job Type *</Label>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {JOB_TYPES.map((type) => {
                    const Icon = type.icon
                    const isSelected = formData.jobType === type.id
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, jobType: type.id, requiredSkills: [type.id] })}
                        className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all ${
                          isSelected
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50 hover:bg-muted"
                        }`}
                      >
                        <Icon className={`h-8 w-8 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                        <span className={`text-xs text-center ${isSelected ? "font-semibold" : ""}`}>{type.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="wage">Daily Wage (₹) *</Label>
                <Input
                  id="wage"
                  type="number"
                  placeholder="500"
                  value={formData.wagePerDay}
                  onChange={(e) => setFormData({ ...formData, wagePerDay: e.target.value })}
                  required
                  min="100"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location (Village/Area) *</Label>
                <Input
                  id="location"
                  placeholder="Enter location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (Days) *</Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="3"
                  value={formData.durationDays}
                  onChange={(e) => setFormData({ ...formData, durationDays: e.target.value })}
                  required
                  min="1"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Job Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Add any additional details about the work..."
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="resize-none"
                />
              </div>

              {formData.jobType && (
                <div className="rounded-lg bg-muted/50 p-4">
                  <h3 className="mb-2 font-semibold">Job Summary</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>
                      <span className="font-medium">Type:</span>{" "}
                      {JOB_TYPES.find((t) => t.id === formData.jobType)?.label}
                    </p>
                    {formData.wagePerDay && (
                      <p>
                        <span className="font-medium">Wage:</span> ₹{formData.wagePerDay}/day
                      </p>
                    )}
                    {formData.location && (
                      <p>
                        <span className="font-medium">Location:</span> {formData.location}
                      </p>
                    )}
                    {formData.durationDays && (
                      <p>
                        <span className="font-medium">Duration:</span> {formData.durationDays} days
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => router.push("/employer/dashboard")}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={isLoading || !formData.jobType}>
                  {isLoading ? "Posting..." : "Post Job"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  )
}

export default function PostJobPage() {
  return (
    <AuthGuard requiredRole="employer">
      <PostJobContent />
    </AuthGuard>
  )
}
