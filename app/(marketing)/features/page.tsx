"use client"

import { motion } from "framer-motion"
import { 
  Phone, Mic, BarChart3, Users, Zap, Shield, Globe, Clock,
  MessageSquare, Headphones, Bot, Workflow, Database, Cloud,
  Bell, Settings, ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    icon: Phone,
    title: "Intelligent Call Routing",
    description: "AI-powered routing ensures customers reach the right agent instantly based on skills, availability, and customer history.",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Mic,
    title: "Voice Analytics",
    description: "Real-time speech analysis detects sentiment, keywords, and compliance issues during every call.",
    color: "bg-green-500/10 text-green-600",
  },
  {
    icon: BarChart3,
    title: "Real-time Dashboard",
    description: "Monitor KPIs, agent performance, and call metrics with customizable live dashboards.",
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    icon: Bot,
    title: "AI Virtual Assistants",
    description: "Deploy intelligent virtual agents that handle routine inquiries 24/7 with natural conversations.",
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    icon: Workflow,
    title: "Automated Workflows",
    description: "Create custom automation rules for follow-ups, escalations, and task assignments.",
    color: "bg-pink-500/10 text-pink-600",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Support",
    description: "Seamlessly handle calls, chat, email, and social media from a unified interface.",
    color: "bg-cyan-500/10 text-cyan-600",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Built-in tools for agent messaging, warm transfers, and supervisor monitoring.",
    color: "bg-indigo-500/10 text-indigo-600",
  },
  {
    icon: Database,
    title: "CRM Integration",
    description: "Native integrations with Salesforce, HubSpot, Zendesk, and 50+ other platforms.",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II certified with end-to-end encryption and role-based access control.",
    color: "bg-red-500/10 text-red-600",
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description: "Distributed across 20+ regions for low latency and 99.99% uptime guarantee.",
    color: "bg-teal-500/10 text-teal-600",
  },
  {
    icon: Cloud,
    title: "Cloud-Native",
    description: "Fully cloud-based with no hardware required. Scale instantly from 5 to 5000 agents.",
    color: "bg-sky-500/10 text-sky-600",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Intelligent alerts for SLA breaches, queue overflows, and performance anomalies.",
    color: "bg-violet-500/10 text-violet-600",
  },
]

const highlights = [
  { icon: Zap, label: "99.99% Uptime", value: "Enterprise-grade reliability" },
  { icon: Clock, label: "< 100ms", value: "Average response time" },
  { icon: Headphones, label: "24/7", value: "Customer support" },
  { icon: Settings, label: "500+", value: "API endpoints" },
]

export default function FeaturesPage() {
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
              <Zap className="h-4 w-4 text-accent" />
              Powerful Features
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Everything you need for{" "}
              <span className="text-accent">world-class</span> support
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From intelligent routing to AI-powered analytics, CallFlow provides
              all the tools your team needs to deliver exceptional customer experiences.
            </p>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-secondary/50"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold mb-1">{item.label}</div>
                  <div className="text-sm text-muted-foreground">{item.value}</div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group p-6 rounded-2xl bg-background border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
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
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to transform your call center?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Start your 14-day free trial today. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-full"
                asChild
              >
                <Link href="/signup">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="/contact">Talk to Sales</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
