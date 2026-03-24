"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started",
    price: "49",
    period: "/agent/month",
    features: [
      "Up to 5 agents",
      "1,000 minutes included",
      "Basic call routing",
      "Standard analytics",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing teams that need more power",
    price: "99",
    period: "/agent/month",
    features: [
      "Up to 25 agents",
      "5,000 minutes included",
      "AI-powered routing",
      "Advanced analytics",
      "Priority support",
      "CRM integrations",
      "Custom workflows",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom needs",
    price: "Custom",
    period: "",
    features: [
      "Unlimited agents",
      "Unlimited minutes",
      "White-label options",
      "Dedicated success manager",
      "SLA guarantee",
      "Custom integrations",
      "On-premise deployment",
      "Advanced security",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export function PricingSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
            Simple, transparent pricing
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-pretty">
            Choose the plan that fits your team. All plans include a 14-day free
            trial with no credit card required.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative rounded-3xl border transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              } ${
                plan.popular
                  ? "border-accent bg-card shadow-xl scale-105"
                  : "border-border bg-card hover:border-accent/50 hover:shadow-lg"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
            
              <div className="p-8">
                {/* Plan Info */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    {plan.price !== "Custom" && (
                      <span className="text-2xl font-medium">$</span>
                    )}
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  className={`w-full rounded-full mb-8 h-12 ${
                    plan.popular ? "" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                  variant={plan.popular ? "default" : "secondary"}
                >
                  {plan.cta}
                </Button>

                {/* Features */}
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className={`flex items-center gap-3 text-sm transition-all duration-300 ${
                        hoveredIndex === index
                          ? "translate-x-1"
                          : "translate-x-0"
                      }`}
                      style={{ transitionDelay: `${featureIndex * 30}ms` }}
                    >
                      <div
                        className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                          plan.popular ? "bg-accent/20" : "bg-secondary"
                        }`}
                      >
                        <Check
                          className={`w-3 h-3 ${
                            plan.popular ? "text-accent" : "text-foreground"
                          }`}
                        />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
