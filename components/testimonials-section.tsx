"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "CallFlow transformed our support operations. Response times dropped by 60% and customer satisfaction is at an all-time high.",
    author: "John Smith",
    role: "VP of Customer Success",
    company: "TechCorp",
    avatar: "SC",
    rating: 5,
  },
  {
    quote:
      "We scaled from 10 to 100 agents seamlessly. The platform just works, and the analytics give us insights we never had before.",
    author: "Emily Rodriguez",
    role: "CTO",
    company: "FinanceHub",
    avatar: "ER",
    rating: 5,
  },

  {
    quote:
      "Outstanding support team. Any issue we have is resolved within hours. It's clear they care about our success.",
    author: "James Wilson",
    role: "Head of Support",
    company: "CloudServe",
    avatar: "JW",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-secondary/30 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-background border border-border text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
            Loved by support teams worldwide
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-pretty">
            See why thousands of companies that trust CallFlow 
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group p-6 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-chart-4 text-chart-4" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-base leading-relaxed mb-6 text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-sm font-medium">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium text-sm">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
