import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="container py-24 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6 text-balance">
          Ready to streamline your workflow?
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Join thousands of teams who have transformed their productivity with StreamLine. Start your free trial today,
          no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-base px-8">
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
            Schedule Demo
          </Button>
        </div>
      </div>
    </section>
  )
}
