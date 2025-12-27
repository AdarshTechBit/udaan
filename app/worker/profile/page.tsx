"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { RatingDisplay } from "@/components/rating-display"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Briefcase, Home, Hammer, ShoppingBag, Car, Zap, Wrench, Scissors, Star } from "lucide-react"
import AIChatWidget from "@/components/AIChatWidget"

const SKILL_OPTIONS = [
  { id: "farming", label: "Farming", icon: Briefcase },
  { id: "construction", label: "Construction", icon: Hammer },
  { id: "household", label: "Household Work", icon: Home },
  { id: "shop", label: "Shop Helper", icon: ShoppingBag },
  { id: "driver", label: "Driver", icon: Car },
  { id: "electrician", label: "Electrician", icon: Zap },
  { id: "plumber", label: "Plumber", icon: Wrench },
  { id: "tailor", label: "Tailor", icon: Scissors },
]

function WorkerProfileContent() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    village: "",
    expectedWage: "",
    experienceYears: "0",
    availability: "weekdays",
    skills: [] as string[],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [ratings, setRatings] = useState<any[]>([])
  const [averageRating, setAverageRating] = useState(0)

  useEffect(() => {
    // Load existing profile data
    const userStr = localStorage.getItem("udaan_user")
    if (userStr) {
      const user = JSON.parse(userStr)
      if (user.profile) {
        setFormData({
          ...formData,
          ...user.profile,
        })
      }
    }

    const ratingsStr = localStorage.getItem("udaan_ratings")
    if (ratingsStr && userStr) {
      const user = JSON.parse(userStr)
      const allRatings = JSON.parse(ratingsStr)
      const workerRatings = allRatings.filter((r: any) => r.workerId === user.phone)
      setRatings(workerRatings)

      if (workerRatings.length > 0) {
        const avg = workerRatings.reduce((sum: number, r: any) => sum + r.rating, 0) / workerRatings.length
        setAverageRating(avg)
      }
    }
  }, [])

  const toggleSkill = (skillId: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skillId) ? prev.skills.filter((s) => s !== skillId) : [...prev.skills, skillId],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate profile save
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Save to localStorage for demo
    const userStr = localStorage.getItem("udaan_user")
    if (userStr) {
      const user = JSON.parse(userStr)
      localStorage.setItem("udaan_user", JSON.stringify({ ...user, profile: formData }))
    }

    setIsLoading(false)
    router.push("/worker/dashboard")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="container mx-auto max-w-3xl px-4 py-12">
        {ratings.length > 0 && (
          <Card className="mb-6 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Your Ratings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RatingDisplay rating={averageRating} totalReviews={ratings.length} size="lg" />
              <div className="mt-4 space-y-3">
                {ratings.slice(0, 3).map((rating: any, idx: number) => (
                  <div key={idx} className="border-b border-border pb-3 last:border-0">
                    <div className="mb-1 flex items-center gap-2">
                      <RatingDisplay rating={rating.rating} showCount={false} size="sm" />
                      <span className="text-xs text-muted-foreground">
                        {new Date(rating.date).toLocaleDateString()}
                      </span>
                    </div>
                    {rating.feedback && <p className="text-sm text-muted-foreground">{rating.feedback}</p>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
            <p className="text-sm text-muted-foreground">Help employers find you by sharing your skills and details</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="village">Village / Location *</Label>
                <Input
                  id="village"
                  placeholder="Enter your village name"
                  value={formData.village}
                  onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experienceYears">Years of Experience *</Label>
                <select
                  id="experienceYears"
                  value={formData.experienceYears}
                  onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                  className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                >
                  <option value="0">Less than 1 year</option>
                  <option value="1">1-2 years</option>
                  <option value="2">2-5 years</option>
                  <option value="5">5-10 years</option>
                  <option value="10">More than 10 years</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="wage">Expected Daily Wage (₹) *</Label>
                <Input
                  id="wage"
                  type="number"
                  placeholder="500"
                  value={formData.expectedWage}
                  onChange={(e) => setFormData({ ...formData, expectedWage: e.target.value })}
                  required
                  min="100"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="availability">Availability *</Label>
                <select
                  id="availability"
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                >
                  <option value="weekdays">Weekdays (Mon-Fri)</option>
                  <option value="weekends">Weekends (Sat-Sun)</option>
                  <option value="everyday">Every Day</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <div className="space-y-3">
                <Label>Select Your Skills * (Choose at least one)</Label>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {SKILL_OPTIONS.map((skill) => {
                    const Icon = skill.icon
                    const isSelected = formData.skills.includes(skill.id)
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => toggleSkill(skill.id)}
                        className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all ${
                          isSelected
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50 hover:bg-muted"
                        }`}
                      >
                        <Icon className={`h-8 w-8 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                        <span className={`text-xs text-center ${isSelected ? "font-semibold" : ""}`}>
                          {skill.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {formData.skills.length === 0 && (
                  <p className="text-xs text-muted-foreground">Please select at least one skill</p>
                )}
              </div>

              {formData.skills.length > 0 && (
                <div className="space-y-2">
                  <Label>Selected Skills</Label>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skillId) => {
                      const skill = SKILL_OPTIONS.find((s) => s.id === skillId)
                      return (
                        <Badge key={skillId} variant="secondary">
                          {skill?.label}
                        </Badge>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => router.push("/worker/dashboard")}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={isLoading || formData.skills.length === 0}>
                  {isLoading ? "Saving..." : "Save Profile"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* AI Analyzer Chat Widget */}
        <AIChatWidget profile={formData} />
      </section>

      <Footer />
    </div>
  )
}

export default function WorkerProfilePage() {
  return (
    <AuthGuard requiredRole="worker">
      <WorkerProfileContent />
    </AuthGuard>
  )
}
