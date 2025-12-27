"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { RatingDisplay } from "@/components/rating-display"
import { useState, useEffect } from "react"
import {
  MapPin,
  IndianRupee,
  Calendar,
  Briefcase,
  Home,
  ShoppingBag,
  Car,
  Zap,
  Wrench,
  Scissors,
  Search,
  ChevronDown,
  Sparkles,
  Package,
  MoreHorizontal,
  ChefHat,
  Tractor,
  HardHat,
  Clock,
} from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const CATEGORIES = [
  {
    id: "farming",
    label: "Farming",
    icon: Tractor,
    bgColor: "bg-green-50",
    iconBgColor: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    id: "construction",
    label: "Construction",
    icon: HardHat,
    bgColor: "bg-orange-50",
    iconBgColor: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    id: "household",
    label: "Household",
    icon: Home,
    bgColor: "bg-purple-50",
    iconBgColor: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    id: "shop",
    label: "Shop Work",
    icon: ShoppingBag,
    bgColor: "bg-blue-50",
    iconBgColor: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    id: "driver",
    label: "Driving",
    icon: Car,
    bgColor: "bg-yellow-50",
    iconBgColor: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
  {
    id: "electrician",
    label: "Electrical",
    icon: Zap,
    bgColor: "bg-amber-50",
    iconBgColor: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  {
    id: "plumber",
    label: "Plumbing",
    icon: Wrench,
    bgColor: "bg-cyan-50",
    iconBgColor: "bg-cyan-100",
    iconColor: "text-cyan-600",
  },
  {
    id: "tailor",
    label: "Tailoring",
    icon: Scissors,
    bgColor: "bg-pink-50",
    iconBgColor: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    id: "cooking",
    label: "Cooking",
    icon: ChefHat,
    bgColor: "bg-red-50",
    iconBgColor: "bg-red-100",
    iconColor: "text-red-600",
  },
  {
    id: "cleaning",
    label: "Cleaning",
    icon: Sparkles,
    bgColor: "bg-teal-50",
    iconBgColor: "bg-teal-100",
    iconColor: "text-teal-600",
  },
  {
    id: "loading",
    label: "Loading",
    icon: Package,
    bgColor: "bg-gray-50",
    iconBgColor: "bg-gray-100",
    iconColor: "text-gray-600",
  },
  {
    id: "other",
    label: "Other",
    icon: MoreHorizontal,
    bgColor: "bg-slate-50",
    iconBgColor: "bg-slate-100",
    iconColor: "text-slate-600",
  },
]

const JOB_ICONS: Record<string, any> = {
  farming: Tractor,
  construction: HardHat,
  household: Home,
  shop: ShoppingBag,
  driver: Car,
  electrician: Zap,
  plumber: Wrench,
  tailor: Scissors,
  cooking: ChefHat,
  cleaning: Sparkles,
  loading: Package,
  other: MoreHorizontal,
}

// Mock jobs for demo
const MOCK_JOBS = [
  {
    id: "1",
    jobType: "farming",
    wagePerDay: "500",
    location: "Rewari",
    durationDays: "3",
    description: "Farm helper needed for harvesting",
    distance: 2,
    employerType: "Farmer",
    employerId: "emp1",
    employerRating: 4.5,
    employerReviews: 12,
    requiredExperience: 2,
  },
  {
    id: "2",
    jobType: "household",
    wagePerDay: "400",
    location: "Pataudi",
    durationDays: "1",
    description: "House cleaning required",
    distance: 1,
    employerType: "Household",
    employerId: "emp2",
    employerRating: 4.8,
    employerReviews: 8,
    requiredExperience: 0,
  },
  {
    id: "3",
    jobType: "construction",
    wagePerDay: "600",
    location: "Dharuhera",
    durationDays: "7",
    description: "Construction helper for building project",
    distance: 5,
    employerType: "Contractor",
    employerId: "emp3",
    employerRating: 4.2,
    employerReviews: 25,
    requiredExperience: 5,
  },
  {
    id: "4",
    jobType: "electrician",
    wagePerDay: "700",
    location: "Rewari",
    durationDays: "2",
    description: "Electrical wiring work",
    distance: 3,
    employerType: "Business",
    employerId: "emp4",
    employerRating: 4.6,
    employerReviews: 15,
    requiredExperience: 3,
  },
  {
    id: "5",
    jobType: "driver",
    wagePerDay: "550",
    location: "Jhajjar",
    durationDays: "5",
    description: "Tractor driver needed",
    distance: 8,
    employerType: "Farmer",
    employerId: "emp1",
    employerRating: 4.5,
    employerReviews: 12,
    requiredExperience: 1,
  },
]

export default function FindJobsPage() {
  const [jobs, setJobs] = useState<any[]>([])
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    minWage: "",
    distance: "any",
    time: "any",
    experience: "any",
  })
  const [sortBy, setSortBy] = useState<"relevance" | "wage" | "distance">("relevance")

  useEffect(() => {
    // Load jobs from localStorage or use mock data
    const jobsStr = localStorage.getItem("udaan_jobs")
    if (jobsStr) {
      const savedJobs = JSON.parse(jobsStr)
      setJobs([...MOCK_JOBS, ...savedJobs])
    } else {
      setJobs(MOCK_JOBS)
    }
  }, [])

  const filteredJobs = jobs.filter((job) => {
    if (
      filters.search &&
      !job.jobType.toLowerCase().includes(filters.search.toLowerCase()) &&
      !job.description?.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false
    if (filters.category && job.jobType !== filters.category) return false
    if (filters.minWage && Number.parseInt(job.wagePerDay) < Number.parseInt(filters.minWage)) return false

    // Distance filter
    if (filters.distance !== "any") {
      const maxDistance = Number.parseInt(filters.distance)
      if (job.distance > maxDistance) return false
    }

    // Experience filter
    if (filters.experience !== "any") {
      const minExperience = Number.parseInt(filters.experience)
      if (job.requiredExperience < minExperience) return false
    }

    return true
  })

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === "wage") {
      return Number.parseInt(b.wagePerDay) - Number.parseInt(a.wagePerDay)
    }
    if (sortBy === "distance") {
      return a.distance - b.distance
    }
    return 0
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="border-b border-border bg-white py-8">
        <div className="container mx-auto max-w-6xl px-4">
          {/* Search Bar and Sort */}
          <div className="mb-4 flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="h-12 bg-background pl-10 pr-4"
              />
            </div>
            <button
              onClick={() => {
                const newSort = sortBy === "relevance" ? "wage" : sortBy === "wage" ? "distance" : "relevance"
                setSortBy(newSort)
              }}
              className="flex h-12 items-center gap-2 rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-muted"
            >
              {sortBy === "relevance" ? "Relevance" : sortBy === "wage" ? "Wage" : "Distance"}
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {/* Category Filter */}
            <button
              onClick={() => setFilters({ ...filters, category: "" })}
              className={`flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                !filters.category
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-muted"
              }`}
            >
              <Briefcase className="h-4 w-4" />
              All Categories
            </button>

            {/* Minimum Wage Filter */}
            <div className="relative">
              <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="number"
                placeholder="₹ Min"
                value={filters.minWage}
                onChange={(e) => setFilters({ ...filters, minWage: e.target.value })}
                className="h-10 w-28 rounded-full border-input bg-background pl-9 pr-4 text-sm"
              />
            </div>

            {/* Distance Filter */}
            <div className="flex h-10 items-center gap-2 rounded-full border border-input bg-background pl-3 pr-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <Select value={filters.distance} onValueChange={(value) => setFilters({ ...filters, distance: value })}>
                <SelectTrigger className="h-auto w-20 border-0 bg-transparent p-0 text-sm font-medium focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="5">5 km</SelectItem>
                  <SelectItem value="10">10 km</SelectItem>
                  <SelectItem value="20">20 km</SelectItem>
                  <SelectItem value="50">50 km</SelectItem>
                  <SelectItem value="100">100 km</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Time/Schedule Filter */}
            <div className="flex h-10 items-center gap-2 rounded-full border border-input bg-background pl-3 pr-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <Select value={filters.time} onValueChange={(value) => setFilters({ ...filters, time: value })}>
                <SelectTrigger className="h-auto w-24 border-0 bg-transparent p-0 text-sm font-medium focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="weekdays">Weekdays</SelectItem>
                  <SelectItem value="weekends">Weekends</SelectItem>
                  <SelectItem value="anytime">Anytime</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Experience Filter */}
            <div className="flex h-10 items-center gap-2 rounded-full border border-input bg-background pl-3 pr-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Select
                value={filters.experience}
                onValueChange={(value) => setFilters({ ...filters, experience: value })}
              >
                <SelectTrigger className="h-auto w-20 border-0 bg-transparent p-0 text-sm font-medium focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="0">0+ yr</SelectItem>
                  <SelectItem value="1">1+ yr</SelectItem>
                  <SelectItem value="2">2+ yr</SelectItem>
                  <SelectItem value="3">3+ yr</SelectItem>
                  <SelectItem value="5">5+ yr</SelectItem>
                  <SelectItem value="10">10+ yr</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/30 py-8">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-xl font-semibold">Select Category</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() =>
                    setFilters({ ...filters, category: filters.category === category.id ? "" : category.id })
                  }
                  className={`flex flex-col items-center gap-3 rounded-xl p-4 transition-all hover:scale-105 ${category.bgColor} ${
                    filters.category === category.id ? "ring-2 ring-primary ring-offset-2" : ""
                  }`}
                >
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full ${category.iconBgColor}`}>
                    <Icon className={`h-7 w-7 ${category.iconColor}`} />
                  </div>
                  <span className="text-center text-sm font-medium text-foreground">{category.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Jobs List */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">{sortedJobs.length} jobs found</p>
          </div>

          <div className="grid gap-4">
            {sortedJobs.map((job) => {
              const Icon = JOB_ICONS[job.jobType] || Briefcase
              return (
                <Card key={job.id} className="border-border transition-shadow hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-start gap-2">
                            <h3 className="text-lg font-semibold capitalize">{job.jobType.replace("-", " ")}</h3>
                            <Badge variant="secondary" className="text-xs">
                              {job.employerType || "Employer"}
                            </Badge>
                          </div>
                          {job.description && <p className="mb-3 text-sm text-muted-foreground">{job.description}</p>}
                          <div className="mb-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <IndianRupee className="h-4 w-4" />₹{job.wagePerDay}/day
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {job.location} ({job.distance} km)
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {job.durationDays} days
                            </span>
                          </div>
                          {job.employerRating && (
                            <RatingDisplay rating={job.employerRating} totalReviews={job.employerReviews} size="sm" />
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 md:flex-col">
                        <Button className="flex-1 md:w-32" asChild>
                          <Link href={`/find-jobs/${job.id}`}>Apply Now</Link>
                        </Button>
                        <Button variant="outline" className="flex-1 bg-transparent md:w-32" asChild>
                          <Link href={`/find-jobs/${job.id}`}>View Details</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            {sortedJobs.length === 0 && (
              <Card className="border-border">
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">No jobs found matching your criteria. Try adjusting filters.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
