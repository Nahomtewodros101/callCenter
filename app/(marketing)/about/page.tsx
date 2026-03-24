"use client"

import { motion } from "framer-motion"
import { 
  Phone, Target, Heart, Globe, Users, Zap, ArrowRight,
  Linkedin, Twitter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const stats = [
  { value: "2019", label: "Founded" },
  { value: "50K+", label: "Active Users" },
  { value: "20+", label: "Countries" },
  { value: "150+", label: "Team Members" },
]

const values = [
  {
    icon: Target,
    title: "Customer Obsession",
    description: "Every decision starts with asking: how does this help our customers deliver better experiences?",
  },
  {
    icon: Heart,
    title: "Empathy First",
    description: "We build with empathy - for agents, for customers, and for the businesses we serve.",
  },
  {
    icon: Zap,
    title: "Move Fast",
    description: "We ship quickly, learn from feedback, and iterate constantly to stay ahead.",
  },
  {
    icon: Globe,
    title: "Think Global",
    description: "We design for scale, building solutions that work for teams of any size, anywhere.",
  },
]

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-Founder",
    bio: "Previously VP of Product at Twilio. Stanford MBA.",
  },
  {
    name: "Michael Torres",
    role: "CTO & Co-Founder",
    bio: "Ex-Google engineer. Built systems serving 1B+ users.",
  },
  {
    name: "Emily Watson",
    role: "VP of Operations",
    bio: "Former Director at Amazon. Operations expert.",
  },
  {
    name: "David Kim",
    role: "VP of Engineering",
    bio: "Led engineering at Slack. MIT Computer Science.",
  },
  {
    name: "James Lee",
    role: "VP of Sales",
    bio: "Built sales teams at Salesforce and HubSpot.",
  },
  {
    name: "Lisa Park",
    role: "VP of Customer Success",
    bio: "Former Zendesk. Customer experience advocate.",
  },
]

const milestones = [
  { year: "2019", event: "CallFlow founded in San Francisco" },
  { year: "2020", event: "Launched AI-powered routing engine" },
  { year: "2021", event: "Reached 10,000 active users" },
  { year: "2022", event: "Series B funding, $50M raised" },
  { year: "2023", event: "Expanded to 15 countries" },
  { year: "2024", event: "Launched virtual assistant platform" },
  { year: "2025", event: "50,000+ users across 20 countries" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm font-medium mb-6">
              <Phone className="h-4 w-4 text-accent" />
              About Us
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              We&apos;re on a mission to humanize customer service
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              CallFlow was founded with a simple belief: technology should make human connections
              easier, not harder. We build tools that help businesses have better conversations.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  CallFlow was born in 2019 when our founders, Sarah and Michael, experienced
                  firsthand the frustration of outdated call center technology. As customers,
                  they hated long wait times and being transferred repeatedly. As product leaders,
                  they knew there had to be a better way.
                </p>
                <p>
                  They set out to build a platform that uses AI not to replace human agents,
                  but to make them more effective. The result is CallFlow - a modern call center
                  platform that helps businesses have better conversations at scale.
                </p>
                <p>
                  Today, CallFlow powers customer support for thousands of companies around the
                  world, from growing startups to Fortune 500 enterprises. But we&apos;re just getting
                  started.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border"
                >
                  <span className="font-bold text-accent">{milestone.year}</span>
                  <span className="text-sm">{milestone.event}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-secondary/50"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Leadership Team</h2>
            <p className="text-muted-foreground">
              The people building the future of customer service
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 rounded-2xl bg-background border border-border text-center"
              >
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-accent mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>
                <div className="flex justify-center gap-2">
                  <a href="#" className="p-2 rounded-full hover:bg-secondary transition-colors">
                    <Linkedin className="h-4 w-4 text-muted-foreground" />
                  </a>
                  <a href="#" className="p-2 rounded-full hover:bg-secondary transition-colors">
                    <Twitter className="h-4 w-4 text-muted-foreground" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-primary text-primary-foreground rounded-3xl p-12 lg:p-16"
          >
            <Users className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Want to join our team?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              We&apos;re always looking for talented people who are passionate about
              building great products and helping customers succeed.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full"
              asChild
            >
              <Link href="/careers">
                View Open Positions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
