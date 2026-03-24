"use client"

import { motion } from "framer-motion"
import { 
  BookOpen, Search, Rocket, Settings, Users, Phone, 
  BarChart3, Bot, Shield, Code2, ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const quickLinks = [
  {
    icon: Rocket,
    title: "Getting Started",
    description: "Set up your account and make your first call in minutes",
    href: "/docs/getting-started",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Phone,
    title: "Call Management",
    description: "Configure routing, queues, and call handling",
    href: "/docs/call-management",
    color: "bg-green-500/10 text-green-600",
  },
  {
    icon: Users,
    title: "Agent Setup",
    description: "Add agents, manage teams, and configure permissions",
    href: "/docs/agents",
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    icon: Bot,
    title: "AI & Automation",
    description: "Set up virtual assistants and automated workflows",
    href: "/docs/ai-automation",
    color: "bg-orange-500/10 text-orange-600",
  },
]

const categories = [
  {
    title: "Platform Basics",
    icon: Settings,
    articles: [
      { title: "Account Setup", href: "#" },
      { title: "Dashboard Overview", href: "#" },
      { title: "User Management", href: "#" },
      { title: "Billing & Plans", href: "#" },
    ],
  },
  {
    title: "Call Center",
    icon: Phone,
    articles: [
      { title: "Call Routing", href: "#" },
      { title: "IVR Configuration", href: "#" },
      { title: "Queue Management", href: "#" },
      { title: "Call Recording", href: "#" },
    ],
  },
  {
    title: "Analytics",
    icon: BarChart3,
    articles: [
      { title: "Real-time Dashboard", href: "#" },
      { title: "Custom Reports", href: "#" },
      { title: "Agent Performance", href: "#" },
      { title: "Export & Scheduling", href: "#" },
    ],
  },
  {
    title: "Integrations",
    icon: Code2,
    articles: [
      { title: "CRM Integrations", href: "#" },
      { title: "API Reference", href: "#" },
      { title: "Webhooks", href: "#" },
      { title: "Zapier & Make", href: "#" },
    ],
  },
  {
    title: "Security",
    icon: Shield,
    articles: [
      { title: "SSO Configuration", href: "#" },
      { title: "Access Control", href: "#" },
      { title: "Data Privacy", href: "#" },
      { title: "Compliance", href: "#" },
    ],
  },
  {
    title: "AI Features",
    icon: Bot,
    articles: [
      { title: "Virtual Assistants", href: "#" },
      { title: "Voice Analytics", href: "#" },
      { title: "Sentiment Analysis", href: "#" },
      { title: "Smart Routing", href: "#" },
    ],
  },
]

const popularArticles = [
  "How to set up your first phone number",
  "Configuring skills-based routing",
  "Creating custom IVR flows",
  "Integrating with Salesforce",
  "Setting up real-time alerts",
]

export default function DocsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background text-sm font-medium mb-6">
              <BookOpen className="h-4 w-4 text-accent" />
              Documentation
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
              How can we help?
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Find guides, tutorials, and API references to get the most out of CallFlow.
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search documentation..."
                className="pl-12 pr-4 py-6 text-lg rounded-full bg-background"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <motion.div
                  key={link.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={link.href}>
                    <div className="group h-full p-6 rounded-2xl bg-background border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                      <div className={`w-12 h-12 rounded-xl ${link.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-semibold mb-2">{link.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-8"
          >
            Browse by Category
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="p-6 rounded-2xl bg-background border border-border"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="font-semibold">{category.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.articles.map((article) => (
                      <li key={article.title}>
                        <Link
                          href={article.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                        >
                          <ArrowRight className="h-3 w-3" />
                          {article.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-6">Popular Articles</h2>
              <ul className="space-y-3">
                {popularArticles.map((article, index) => (
                  <li key={article}>
                    <Link
                      href="#"
                      className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium">{article}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-6">Need More Help?</h2>
              <div className="space-y-4">
                <div className="p-6 rounded-2xl bg-secondary/50 border border-border">
                  <h3 className="font-semibold mb-2">Contact Support</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our support team is available 24/7 to help with any questions.
                  </p>
                  <Button variant="outline" className="rounded-full" asChild>
                    <Link href="/help">Open Help Center</Link>
                  </Button>
                </div>
                <div className="p-6 rounded-2xl bg-secondary/50 border border-border">
                  <h3 className="font-semibold mb-2">Developer Resources</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Explore our API documentation and integration guides.
                  </p>
                  <Button variant="outline" className="rounded-full" asChild>
                    <Link href="/api-docs">View API Docs</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
