"use client"

import { useEffect, useRef, useState } from "react"
import {
  Phone,
  Brain,
  BarChart3,
  Globe,
  Shield,
  Zap,
  MessageSquare,
  Clock,
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Routing",
    description:
      "Smart call routing that learns from patterns and connects customers to the right agent instantly.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description:
      "Live dashboards with actionable insights, call metrics, and performance tracking.",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description:
      "Support customers in 50+ languages with automatic translation and localized experiences.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 compliant with end-to-end encryption, ensuring your data stays protected.",
  },
  {
    icon: Zap,
    title: "Instant Integration",
    description:
      "Connect with your existing CRM, helpdesk, and tools in minutes, not months.",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Support",
    description:
      "Unified inbox for calls, chat, email, and social media — all in one place.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "AI assistants handle inquiries around the clock, so you never miss a customer.",
  },
  {
    icon: Phone,
    title: "HD Voice Quality",
    description:
      "Crystal-clear audio with noise cancellation and adaptive bandwidth optimization.",
  },
]

export function FeaturesSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => [...new Set([...prev, index])])
          }
        },
        { threshold: 0.2 }
      )

      if (ref) observer.observe(ref)
      return observer
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  return (
    <section id="features" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
            Everything you need to deliver
            <br />
            <span className="relative inline-block mt-2">
              exceptional support
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-accent/20 -z-10 rounded" />
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-pretty">
            Powerful features designed to help your team work smarter, respond
            faster, and keep customers happy.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isVisible = visibleItems.includes(index)

            return (
              <div
                key={index}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                className={`group relative p-6 rounded-2xl border border-border bg-card hover:bg-secondary/50 hover:border-accent/30 transition-all duration-500 cursor-default ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {/* Icon */}
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
