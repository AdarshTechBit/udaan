"use client"

import { Suspense } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RatingForm } from "@/components/rating-form"
import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

function RateWorkerContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const [workerInfo, setWorkerInfo] = useState({ id: "", name: "", jobId: "" })

  useEffect(() => {
    const workerId = searchParams.get("workerId")
    const workerName = searchParams.get("workerName")
    const jobId = searchParams.get("jobId")

    if (workerId && workerName && jobId) {
      setWorkerInfo({ id: workerId, name: workerName, jobId })
    }
  }, [searchParams])

  const handleSubmitRating = async (rating: number, feedback: string) => {
    // Save rating to localStorage
    const ratingsStr = localStorage.getItem("udaan_ratings")
    const ratings = ratingsStr ? JSON.parse(ratingsStr) : []

    const newRating = {
      workerId: workerInfo.id,
      workerName: workerInfo.name,
      jobId: workerInfo.jobId,
      employerId: user?.phone,
      rating,
      feedback,
      date: new Date().toISOString(),
    }

    ratings.push(newRating)
    localStorage.setItem("udaan_ratings", JSON.stringify(ratings))

    // Redirect to dashboard
    router.push("/employer/dashboard")
  }

  if (!workerInfo.id) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <section className="container mx-auto max-w-3xl px-4 py-12">
          <Card className="border-border">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Invalid worker information. Please try again.</p>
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
        <RatingForm
          workerId={workerInfo.id}
          workerName={workerInfo.name}
          jobId={workerInfo.jobId}
          onSubmit={handleSubmitRating}
          onCancel={() => router.push("/employer/dashboard")}
        />
      </section>

      <Footer />
    </div>
  )
}

function RateWorkerPage() {
  return (
    <AuthGuard requiredRole="employer">
      <Suspense fallback={null}>
        <RateWorkerContent />
      </Suspense>
    </AuthGuard>
  )
}

export default RateWorkerPage
