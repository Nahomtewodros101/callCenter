"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, BarChart3, Users, Zap } from "lucide-react";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Split layout container */}
      <div className="relative z-0 grid grid-cols-1 lg:grid-cols-5 w-full h-full">
        {/* LEFT: Image background - 40% on lg+ */}
        <div className="relative lg:col-span-2 h-full min-h-[50vh] lg:min-h-screen">
          {/* Background image */}
          <div
            className="absolute inset-0  rounded-tl-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('phone.jpg')`, // ← change this path
              // You can also use: https://images.unsplash.com/... for testing
            }}
          ></div>
        </div>

        {/* RIGHT: Content - 60% on lg+ */}
        <div className="relative z-10 lg:col-span-3 flex items-center justify-center px-6 lg:px-12">
          <div className="max-w-4xl w-full text-center lg:text-left">
            {/* Headline */}
            <h1
              className={`text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] mb-6 transition-all duration-700 delay-100 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <span className="block text-balance">Customer support</span>
              <span className="block text-balance">
                that{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">scales</span>
                  <span className="absolute bottom-2 left-0 right-0 h-4 bg-accent/30 -rotate-1 rounded" />
                </span>
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className={`max-w-2xl mx-auto lg:mx-0 text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 transition-all duration-700 delay-200 text-pretty ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              Transform your call center with real-time analytics, seamless
              integrations and powerful user & client management — delivering
              exceptional experiences at any scale.
            </p>

            {/* Stats */}
            <div
              className={`grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 transition-all duration-700 delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {[
                { value: "10M+", label: "Calls Handled" },
                { value: "99.9%", label: "Uptime SLA" },
                { value: "45%", label: "Cost Reduction" },
                { value: "3min", label: "Avg Response" },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-3xl sm:text-4xl font-bold mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
