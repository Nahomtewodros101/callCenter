"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Check,
  Headphones,
  Wrench,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    title: "Customer Support",
    description:
      "Provide world-class assistance for general inquiries, account management, and billing questions 24/7.",
    icon: Headphones,
    color: "text-accent",
    bgColor: "bg-blue-500/10",
    benefits: [
      "24/7 Availability",
      "Multilingual support",
      "Fast resolution times",
      "High satisfaction rates",
    ],
  },
  {
    title: "Technical Helpdesk",
    description:
      "Specialized technical support to help your customers troubleshoot issues and master your product.",
    icon: Wrench,
    color: "text-accent",
    bgColor: "bg-blue-500/10",
    benefits: [
      "Tier 1 & 2 support",
      "Remote troubleshooting",
      "Bug reporting sync",
      "Detailed documentation",
    ],
  },
  {
    title: "Order Processing",
    description:
      "Streamline your sales funnel with expert order entry, payment processing, and shipment tracking.",
    icon: ShoppingBag,
    color: "text-accent",
    bgColor: "bg-blue-500/10",
    benefits: [
      "Secure transactions",
      "Refund management",
      "Inventory updates",
      "Cross-selling focus",
    ],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function SolutionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ActiveIcon = solutions[activeIndex].icon;

  return (
    <section id="solutions" className="py-24 lg:py-32 bg-secondary/30">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-background border border-border text-sm font-medium mb-4">
            Solutions
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
            Built for <span className="text-accent">every</span> use{" "}
            <span className="text-accent">case</span>
          </h2>
        </motion.div>

        {/* Solution Tabs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {solutions.map((solution, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeIndex === index
                  ? "bg-accent text-black border border-accent text-foreground"
                  : "bg-background border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
              }`}
            >
              {solution.title}
            </button>
          ))}
        </motion.div>

        {/* Solution Content */}
        <motion.div
          variants={itemVariants}
          className="grid lg:grid-cols-2 gap-12 items-center min-h-[450px]"
        >
          <AnimatePresence mode="wait">
            {/* Visual side: Slides in from the left */}
            <motion.div
              key={`visual-${activeIndex}`}
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative aspect-square lg:aspect-video rounded-3xl bg-background border border-border overflow-hidden flex items-center justify-center shadow-inner"
            >
              <div
                className={`p-12 rounded-full ${solutions[activeIndex].bgColor}`}
              >
                <ActiveIcon
                  className={`w-24 h-24 ${solutions[activeIndex].color}`}
                />
              </div>
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent to-transparent" />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {/* Content side: Slides in from the right */}
            <motion.div
              key={`content-${activeIndex}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-6"
            >
              <h3 className="text-3xl lg:text-4xl font-bold">
                {solutions[activeIndex].title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {solutions[activeIndex].description}
              </p>

              <ul className="space-y-4">
                {solutions[activeIndex].benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 text-base"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-accent" />
                    </div>
                    {benefit}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
