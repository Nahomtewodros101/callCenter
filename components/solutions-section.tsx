"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const solutions = [
  {
    title: "Inbound Support",
    description:
      "Handle customer inquiries with AI-powered routing, smart queuing, and real-time agent assistance.",
    image: "/solutions-inbound.jpg",
    benefits: [
      "Reduce wait times by 60%",
      "AI-suggested responses",
      "Automatic ticket creation",
      "Sentiment analysis",
    ],
  },
  {
    title: "Outbound Campaigns",
    description:
      "Run efficient outreach campaigns with predictive dialing, contact management, and compliance tools.",
    image: "/solutions-outbound.jpg",
    benefits: [
      "3x more connections per hour",
      "Smart contact scheduling",
      "Do-not-call compliance",
      "Real-time campaign analytics",
    ],
  },
  {
    title: "Virtual Assistants",
    description:
      "Deploy AI agents that handle routine inquiries, qualify leads, and provide 24/7 self-service support.",
    image: "/solutions-ai.jpg",
    benefits: [
      "Handle 70% of queries automatically",
      "Natural language understanding",
      "Seamless handoff to agents",
      "Continuous learning & improvement",
    ],
  },
]

export function SolutionsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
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
      id="solutions"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-secondary/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-background border border-border text-sm font-medium mb-4">
            Solutions
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
            Built for every use case
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-pretty">
            Whether you&apos;re handling inbound support or running outreach
            campaigns, we&apos;ve got you covered.
          </p>
        </div>

        {/* Solution Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {solutions.map((solution, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeIndex === index
                  ? "bg-primary text-primary-foreground"
                  : "bg-background border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
              }`}
            >
              {solution.title}
            </button>
          ))}
        </div>

        {/* Solution Content */}
        <div
          className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Image/Visual */}
          <div className="relative aspect-[4/3] rounded-3xl bg-gradient-to-br from-accent/20 via-secondary to-background border border-border overflow-hidden group">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated Dashboard Mockup */}
              <div className="w-[90%] h-[85%] rounded-2xl bg-card border border-border shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="h-10 bg-secondary/80 border-b border-border flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-chart-4/60" />
                  <div className="w-3 h-3 rounded-full bg-chart-2/60" />
                </div>
                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-4">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl bg-secondary/50 animate-pulse"
                        style={{ animationDelay: `${i * 200}ms` }}
                      >
                        <div className="w-12 h-6 bg-accent/20 rounded mb-2" />
                        <div className="w-16 h-3 bg-muted rounded" />
                      </div>
                    ))}
                  </div>
                  {/* Chart Area */}
                  <div className="h-32 rounded-xl bg-secondary/30 flex items-end justify-around p-4 gap-2">
                    {[40, 65, 45, 80, 55, 70, 90, 60].map((height, i) => (
                      <div
                        key={i}
                        className="w-full rounded-t bg-accent/60 transition-all duration-500 group-hover:bg-accent"
                        style={{
                          height: `${height}%`,
                          transitionDelay: `${i * 50}ms`,
                        }}
                      />
                    ))}
                  </div>
                  {/* List Items */}
                  <div className="space-y-2">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30"
                      >
                        <div className="w-8 h-8 rounded-full bg-accent/20" />
                        <div className="flex-1 space-y-1">
                          <div className="w-24 h-3 bg-muted rounded" />
                          <div className="w-16 h-2 bg-muted/50 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Floating Elements */}
            <div className="absolute top-8 right-8 px-4 py-2 rounded-xl bg-card border border-border shadow-lg animate-float">
              <span className="text-sm font-medium">+150% efficiency</span>
            </div>
            <div
              className="absolute bottom-12 left-8 px-4 py-2 rounded-xl bg-card border border-border shadow-lg animate-float"
              style={{ animationDelay: "1s" }}
            >
              <span className="text-sm font-medium">Real-time sync</span>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl lg:text-4xl font-bold">
              {solutions[activeIndex].title}
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {solutions[activeIndex].description}
            </p>

            <ul className="space-y-4">
              {solutions[activeIndex].benefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-base"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Button size="lg" className="group rounded-full">
                <span>Learn more</span>
                <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
