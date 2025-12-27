import { Zap, Shield, BarChart3, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Built for speed with cutting-edge technology. Experience instant responses and seamless performance across all devices.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-level encryption and compliance standards. Your data is protected with industry-leading security protocols.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Real-time insights and comprehensive reporting. Make data-driven decisions with powerful visualization tools.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together effortlessly with built-in collaboration tools. Share, comment, and iterate in real-time.",
  },
]

export function Features() {
  return (
    <section id="features" className="container py-24 md:py-32 bg-secondary/20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4 text-balance">
            Everything you need to succeed
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Powerful features designed to help your team work more efficiently and achieve more together.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="relative overflow-hidden border-border bg-card hover:border-primary/50 transition-colors"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
