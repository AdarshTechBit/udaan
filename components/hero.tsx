import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="container py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 inline-block">
          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Streamline your workflow
          </span>
        </div>

        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          The complete platform to <span className="text-primary">streamline</span> your business
        </h1>

        <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
          Empower your team to work smarter, not harder. Our integrated platform helps you automate workflows, track
          progress, and scale effortlessly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="text-base px-8">
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
            Watch Demo
          </Button>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">No credit card required • Free 14-day trial</p>
      </div>
    </section>
  )
}
