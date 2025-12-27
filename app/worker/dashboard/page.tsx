"use client"

import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"
import { Briefcase, User, MessageCircle, LogOut } from "lucide-react"

function WorkerDashboardContent() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="container mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Worker Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Phone: {user?.phone}</p>
          </div>
          <Button variant="outline" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Find Jobs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">Browse and apply to nearby job opportunities</p>
              <Button className="w-full" asChild>
                <Link href="/find-jobs">Browse Jobs</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-secondary" />
                My Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">Update your skills and availability</p>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/worker/profile">Edit Profile</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-accent" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">Chat with potential employers</p>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/worker/messages">View Messages</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-border">
          <CardHeader>
            <CardTitle>My Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-sm text-muted-foreground">No applications yet. Start browsing jobs!</p>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  )
}

export default function WorkerDashboardPage() {
  return (
    <AuthGuard requiredRole="worker">
      <WorkerDashboardContent />
    </AuthGuard>
  )
}
