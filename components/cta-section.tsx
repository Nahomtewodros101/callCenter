"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, Phone, Mail, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`relative rounded-[2.5rem] bg-primary overflow-hidden transition-all duration-700 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative px-8 py-16 md:px-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center">
              {/* Headline */}
              <h2
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 transition-all duration-700 delay-100 text-balance ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Ready to transform your customer support?
              </h2>

              {/* Subheadline */}
              <p
                className={`text-lg md:text-xl text-primary-foreground/80 mb-10 transition-all duration-700 delay-200 text-pretty ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Join thousands of companies delivering exceptional experiences.
                Start your free trial today — no credit card required.
              </p>

              {/* CTAs */}
              <div
                className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-700 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <Button
                  size="lg"
                  className="group rounded-full px-8 h-14 text-base bg-background text-foreground hover:bg-background/90"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 h-14 text-base border-2 border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 hover:border-primary-foreground/50"
                >
                  Schedule a Demo
                </Button>
              </div>

              {/* Contact Options */}
              <div
                className={`flex flex-wrap items-center justify-center gap-6 text-primary-foreground/70 transition-all duration-700 delay-400 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">1-800-CALLFLOW</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">sales@callflow.io</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-sm">Live Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
