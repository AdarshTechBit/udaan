import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Smartphone, UserCircle, Search, MessageCircle, Briefcase, CheckCircle } from "lucide-react"

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30 py-12 md:py-20">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold md:text-5xl">How Udaan Works</h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Getting started is simple. Just follow these easy steps to find work or hire workers.
          </p>
        </div>
      </section>

      {/* For Workers Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">For Workers</h2>
          <div className="grid gap-8 md:gap-12">
            {/* Step 1 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="order-2 md:order-1">
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <Smartphone className="h-32 w-32 text-primary" />
                  </CardContent>
                </Card>
              </div>
              <div className="order-1 flex flex-col justify-center md:order-2">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  1
                </div>
                <h3 className="mb-3 text-2xl font-bold">Sign Up with Your Phone</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Enter your mobile number and receive an OTP. Verify the OTP to create your account. No passwords to
                  remember!
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="flex flex-col justify-center">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-lg font-bold text-secondary-foreground">
                  2
                </div>
                <h3 className="mb-3 text-2xl font-bold">Create Your Profile</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Add your name, skills, village location, and expected daily wage. Choose from easy icon-based skill
                  options.
                </p>
              </div>
              <div>
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <UserCircle className="h-32 w-32 text-secondary" />
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="order-2 md:order-1">
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <Search className="h-32 w-32 text-accent" />
                  </CardContent>
                </Card>
              </div>
              <div className="order-1 flex flex-col justify-center md:order-2">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-lg font-bold text-accent-foreground">
                  3
                </div>
                <h3 className="mb-3 text-2xl font-bold">Find Nearby Jobs</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Browse job cards showing work type, daily wage, and distance. Filter by skills, salary, and location
                  to find the perfect match.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="flex flex-col justify-center">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  4
                </div>
                <h3 className="mb-3 text-2xl font-bold">Apply and Chat</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Apply with one tap. Chat directly with the employer to confirm details, timing, and location. Get
                  hired faster!
                </p>
              </div>
              <div>
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <MessageCircle className="h-32 w-32 text-primary" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" asChild>
              <Link href="/find-jobs">Start Finding Jobs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* For Employers Section */}
      <section className="border-y border-border bg-muted/30 py-12 md:py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">For Employers</h2>
          <div className="grid gap-8 md:gap-12">
            {/* Step 1 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="order-2 md:order-1">
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <Smartphone className="h-32 w-32 text-secondary" />
                  </CardContent>
                </Card>
              </div>
              <div className="order-1 flex flex-col justify-center md:order-2">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-lg font-bold text-secondary-foreground">
                  1
                </div>
                <h3 className="mb-3 text-2xl font-bold">Register as Employer</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Sign up with your mobile number using OTP. Add your business type, name, and location.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="flex flex-col justify-center">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-lg font-bold text-accent-foreground">
                  2
                </div>
                <h3 className="mb-3 text-2xl font-bold">Post Your Job</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Select job type, set daily wage, add duration and location. Post in seconds and reach local workers
                  instantly.
                </p>
              </div>
              <div>
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <Briefcase className="h-32 w-32 text-accent" />
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="order-2 md:order-1">
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <MessageCircle className="h-32 w-32 text-primary" />
                  </CardContent>
                </Card>
              </div>
              <div className="order-1 flex flex-col justify-center md:order-2">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  3
                </div>
                <h3 className="mb-3 text-2xl font-bold">Review and Hire</h3>
                <p className="leading-relaxed text-muted-foreground">
                  See applications from qualified workers. Review their skills and ratings. Chat to confirm and hire the
                  best match.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <div className="flex flex-col justify-center">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-lg font-bold text-secondary-foreground">
                  4
                </div>
                <h3 className="mb-3 text-2xl font-bold">Complete and Rate</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Once work is done, mark the job as complete. Rate the worker to help build trust in the community.
                </p>
              </div>
              <div>
                <Card className="h-full border-border">
                  <CardContent className="flex h-full items-center justify-center p-8">
                    <CheckCircle className="h-32 w-32 text-secondary" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/hire-workers">Start Hiring Workers</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
