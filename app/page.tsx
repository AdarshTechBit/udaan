import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Users, Shield, MapPin, Briefcase, Home, Hammer, ShoppingBag, Car, Zap, Wrench, Scissors } from "lucide-react"
import AIHomeWidget from "@/components/AIHomeWidget"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="container mx-auto max-w-7xl px-4 py-12 md:py-20">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Connecting Rural India with Local Job Opportunities
            </h1>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              Find nearby work or hire trusted workers in your village. Simple, fast, and made for Bharat.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="text-base" asChild>
                <Link href="/find-jobs">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Find Jobs
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent" asChild>
                <Link href="/hire-workers">
                  <Users className="mr-2 h-5 w-5" />
                  Hire Workers
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src="/rural-indian-workers-and-farmers-using-mobile-phon.jpg"
              alt="Rural workers connecting through Udaan"
              className="h-auto w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-y border-border bg-muted/30 py-12 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Why Choose Udaan?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Local Jobs Only</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Find work near your village. No need to migrate far from home.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <Shield className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Verified Workers</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Trust ratings and reviews help you hire with confidence.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Easy to Use</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Simple OTP login. Large buttons. Works on any phone.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Direct Chat</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Talk directly with employers. Confirm work details quickly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Job Categories Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Popular Job Categories</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            <Link href="/find-jobs?category=farming">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Briefcase className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold">Farming</h3>
                </CardContent>
              </Card>
            </Link>

            <Link href="/find-jobs?category=construction">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10">
                    <Hammer className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="font-semibold">Construction</h3>
                </CardContent>
              </Card>
            </Link>

            <Link href="/find-jobs?category=household">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <Home className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-semibold">Household</h3>
                </CardContent>
              </Card>
            </Link>

            <Link href="/find-jobs?category=shops">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <ShoppingBag className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold">Shops</h3>
                </CardContent>
              </Card>
            </Link>

            <Link href="/find-jobs?category=driver">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10">
                    <Car className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="font-semibold">Drivers</h3>
                </CardContent>
              </Card>
            </Link>

            <Link href="/find-jobs?category=electrician">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <Zap className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-semibold">Electrician</h3>
                </CardContent>
              </Card>
            </Link>

            <Link href="/find-jobs?category=plumber">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Wrench className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold">Plumber</h3>
                </CardContent>
              </Card>
            </Link>

            <Link href="/find-jobs?category=tailor">
              <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10">
                    <Scissors className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="font-semibold">Tailors</h3>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-y border-border bg-primary py-12 text-primary-foreground md:py-20">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl">
            Join Udaan Today and Unlock Nearby Opportunities
          </h2>
          <p className="mb-8 text-pretty text-lg leading-relaxed opacity-90 md:text-xl">
            Whether you're looking for work or need to hire someone, get started in minutes with just your phone number.
          </p>
          <Button size="lg" variant="secondary" className="text-base" asChild>
            <Link href="/login">Get Started Now</Link>
          </Button>
        </div>
      </section>

      <Footer />

      {/* AI Assistant widget (floating) */}
      <AIHomeWidget />
    </div>
  )
}
