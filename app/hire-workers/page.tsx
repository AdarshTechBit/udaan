"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import {
  MapPin,
  Star,
  IndianRupee,
  Briefcase,
  Home,
  Hammer,
  ShoppingBag,
  Car,
  Zap,
  Wrench,
  Scissors,
} from "lucide-react"
import Link from "next/link"

const SKILL_ICONS: Record<string, any> = {
  farming: Briefcase,
  construction: Hammer,
  household: Home,
  shop: ShoppingBag,
  driver: Car,
  electrician: Zap,
  plumber: Wrench,
  tailor: Scissors,
}

// Mock workers for demo
const MOCK_WORKERS = [
  {
    id: "1",
    name: "Ravi Kumar",
    skills: ["electrician", "plumber"],
    village: "Rewari",
    expectedWage: "700",
    availability: "Weekdays",
    rating: 4.5,
    reviewCount: 12,
    distance: "2 km",
  },
  {
    id: "2",
    name: "Sunita Devi",
    skills: ["household"],
    village: "Pataudi",
    expectedWage: "500",
    availability: "Every Day",
    rating: 4.8,
    reviewCount: 25,
    distance: "1 km",
  },
  {
    id: "3",
    name: "Mahesh Singh",
    skills: ["construction", "farming"],
    village: "Dharuhera",
    expectedWage: "600",
    availability: "Flexible",
    rating: 4.3,
    reviewCount: 8,
    distance: "5 km",
  },
  {
    id: "4",
    name: "Priya Sharma",
    skills: ["tailor"],
    village: "Rewari",
    expectedWage: "550",
    availability: "Weekdays",
    rating: 4.9,
    reviewCount: 30,
    distance: "3 km",
  },
  {
    id: "5",
    name: "Amit Yadav",
    skills: ["driver"],
    village: "Jhajjar",
    expectedWage: "600",
    availability: "Every Day",
    rating: 4.6,
    reviewCount: 15,
    distance: "8 km",
  },
]

export default function HireWorkersPage() {
  const [filters, setFilters] = useState({
    search: "",
    minRating: "",
    maxWage: "",
  })

  const filteredWorkers = MOCK_WORKERS.filter((worker) => {
    if (filters.minRating && worker.rating < Number.parseFloat(filters.minRating)) return false
    if (filters.maxWage && Number.parseInt(worker.expectedWage) > Number.parseInt(filters.maxWage)) return false
    if (
      filters.search &&
      !worker.skills.some((skill) => skill.toLowerCase().includes(filters.search.toLowerCase())) &&
      !worker.name.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <h1 className="mb-4 text-3xl font-bold md:text-4xl">Hire Local Workers</h1>
          <p className="text-muted-foreground">Find skilled workers near you with verified profiles and ratings</p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="border-b border-border bg-background py-6">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="search">Search by skill or name</Label>
              <Input
                id="search"
                placeholder="e.g., electrician, plumber"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minRating">Minimum rating</Label>
              <Input
                id="minRating"
                type="number"
                placeholder="4.0"
                step="0.1"
                min="0"
                max="5"
                value={filters.minRating}
                onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxWage">Max wage (₹/day)</Label>
              <Input
                id="maxWage"
                type="number"
                placeholder="700"
                value={filters.maxWage}
                onChange={(e) => setFilters({ ...filters, maxWage: e.target.value })}
                className="h-11"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workers List */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{filteredWorkers.length} workers found</p>
          </div>

          <div className="grid gap-4">
            {filteredWorkers.map((worker) => {
              const mainSkillIcon = SKILL_ICONS[worker.skills[0]] || Briefcase
              const Icon = mainSkillIcon
              return (
                <Card key={worker.id} className="border-border transition-shadow hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                          <Icon className="h-6 w-6 text-secondary" />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-start gap-2">
                            <h3 className="text-lg font-semibold">{worker.name}</h3>
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="h-4 w-4 fill-accent text-accent" />
                              <span className="font-medium">{worker.rating}</span>
                              <span className="text-muted-foreground">({worker.reviewCount})</span>
                            </div>
                          </div>
                          <div className="mb-3 flex flex-wrap gap-2">
                            {worker.skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="capitalize">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <IndianRupee className="h-4 w-4" />₹{worker.expectedWage}/day
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {worker.village} ({worker.distance})
                            </span>
                            <span>Availability: {worker.availability}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 md:flex-col">
                        <Button className="flex-1 md:w-32" asChild>
                          <Link href={`/hire-workers/${worker.id}`}>Contact</Link>
                        </Button>
                        <Button variant="outline" className="flex-1 bg-transparent md:w-32" asChild>
                          <Link href={`/hire-workers/${worker.id}`}>View Profile</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            {filteredWorkers.length === 0 && (
              <Card className="border-border">
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    No workers found matching your criteria. Try adjusting filters.
                  </p>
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
