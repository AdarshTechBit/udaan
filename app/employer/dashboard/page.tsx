"use client"

import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"
import { Plus, Briefcase, MessageCircle, LogOut } from "lucide-react"

function EmployerDashboardContent() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="container mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Employer Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Phone: {user?.phone}</p>
          </div>
          <Button variant="outline" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        <div className="mb-6">
          <Button size="lg" asChild>
            <Link href="/employer/post-job">
              <Plus className="mr-2 h-5 w-5" />
              Post a New Job
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                My Job Posts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">View and manage your job listings</p>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/employer/jobs">View All Jobs</Link>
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
              <p className="mb-4 text-sm text-muted-foreground">Chat with applicants</p>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/employer/messages">View Messages</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-border">
          <CardHeader>
            <CardTitle>Active Job Listings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-sm text-muted-foreground">
              No active jobs. Post your first job to start hiring!
            </p>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  )
}

export default function EmployerDashboardPage() {
  return (
    <AuthGuard requiredRole="employer">
      <EmployerDashboardContent />
    </AuthGuard>
  )
}
