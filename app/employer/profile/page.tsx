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
import { useAuth } from "@/hooks/use-auth"
import { Building2, MapPin, CheckCircle2, Briefcase, Star, Edit } from "lucide-react"
import Link from "next/link"

function EmployerProfileContent() {
  const router = useRouter()
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    businessType: "farmer",
    village: "",
    businessDescription: "",
    contactEmail: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [jobs, setJobs] = useState<any[]>([])
  const [ratings, setRatings] = useState<any[]>([])
  const [averageRating, setAverageRating] = useState(0)
  const [isVerified, setIsVerified] = useState(false)

  useEffect(() => {
    // Load existing profile data
    const userStr = localStorage.getItem("udaan_user")
    if (userStr) {
      const userData = JSON.parse(userStr)
      if (userData.profile) {
        setFormData({
          ...formData,
          ...userData.profile,
        })
      }
      setIsVerified(userData.verificationStatus === "verified")
    }

    const jobsStr = localStorage.getItem("udaan_jobs")
    if (jobsStr && user) {
      const allJobs = JSON.parse(jobsStr)
      const employerJobs = allJobs.filter((j: any) => j.employerId === user.phone)
      setJobs(employerJobs)
    }

    const ratingsStr = localStorage.getItem("udaan_employer_ratings")
    if (ratingsStr && user) {
      const allRatings = JSON.parse(ratingsStr)
      const employerRatings = allRatings.filter((r: any) => r.employerId === user.phone)
      setRatings(employerRatings)

      if (employerRatings.length > 0) {
        const avg = employerRatings.reduce((sum: number, r: any) => sum + r.rating, 0) / employerRatings.length
        setAverageRating(avg)
      }
    }
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate profile save
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Save to localStorage for demo
    const userStr = localStorage.getItem("udaan_user")
    if (userStr) {
      const userData = JSON.parse(userStr)
      localStorage.setItem("udaan_user", JSON.stringify({ ...userData, profile: formData }))
    }

    setIsLoading(false)
    setIsEditing(false)
  }

  if (!isEditing) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />

        <section className="container mx-auto max-w-5xl px-4 py-12">
          {/* Profile Header */}
          <Card className="mb-6 border-border">
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <h1 className="text-2xl font-bold">{formData.name || "Complete Your Profile"}</h1>
                      {isVerified && (
                        <Badge variant="default" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <Building2 className="h-4 w-4" />
                        {formData.businessType
                          ? formData.businessType.charAt(0).toUpperCase() + formData.businessType.slice(1)
                          : "Business Type"}
                      </p>
                      {formData.village && (
                        <p className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {formData.village}
                        </p>
                      )}
                      {user?.phone && <p className="flex items-center gap-2">Phone: {user.phone}</p>}
                    </div>
                    {formData.businessDescription && <p className="mt-3 text-sm">{formData.businessDescription}</p>}
                  </div>
                </div>
                <Button onClick={() => setIsEditing(true)} className="gap-2">
                  <Edit className="h-4 w-4" />
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Ratings Section */}
          {ratings.length > 0 && (
            <Card className="mb-6 border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Employer Ratings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RatingDisplay rating={averageRating} totalReviews={ratings.length} size="lg" />
                <div className="mt-4 space-y-3">
                  {ratings.slice(0, 5).map((rating: any, idx: number) => (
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

          {/* Listed Jobs Section */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-primary" />
                  Listed Jobs ({jobs.length})
                </CardTitle>
                <Button asChild>
                  <Link href="/employer/post-job">Post New Job</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {jobs.length > 0 ? (
                <div className="space-y-3">
                  {jobs.map((job: any) => (
                    <div key={job.id} className="rounded-lg border border-border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold capitalize">{job.jobType.replace("-", " ")}</h3>
                          <p className="text-sm text-muted-foreground">{job.description}</p>
                          <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
                            <span>₹{job.wagePerDay}/day</span>
                            <span>{job.durationDays} days</span>
                            <span>{job.location}</span>
                          </div>
                        </div>
                        <Badge variant={job.status === "active" ? "default" : "secondary"}>
                          {job.status || "Active"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="mb-4 text-sm text-muted-foreground">
                    You haven't posted any jobs yet. Start hiring today!
                  </p>
                  <Button asChild>
                    <Link href="/employer/post-job">Post Your First Job</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="container mx-auto max-w-3xl px-4 py-12">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-2xl">Edit Your Profile</CardTitle>
            <p className="text-sm text-muted-foreground">Update your business information</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name / Business Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter your name or business name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type *</Label>
                <select
                  id="businessType"
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                >
                  <option value="farmer">Farmer</option>
                  <option value="household">Household</option>
                  <option value="shop">Shop Owner</option>
                  <option value="contractor">Contractor</option>
                  <option value="business">Business Owner</option>
                  <option value="other">Other</option>
                </select>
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
                <Label htmlFor="businessDescription">Business Description (Optional)</Label>
                <textarea
                  id="businessDescription"
                  value={formData.businessDescription}
                  onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                  placeholder="Tell workers about your business..."
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  maxLength={300}
                />
                <p className="text-xs text-muted-foreground">{formData.businessDescription.length}/300 characters</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email (Optional)</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  className="h-11"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Profile"}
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

export default function EmployerProfilePage() {
  return (
    <AuthGuard requiredRole="employer">
      <EmployerProfileContent />
    </AuthGuard>
  )
}
