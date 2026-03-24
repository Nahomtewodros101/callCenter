"use client"

import { motion } from "framer-motion"
import { Search, ArrowRight, Zap, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState } from "react"

const categories = [
  "All",
  "CRM",
  "Help Desk",
  "Communication",
  "Analytics",
  "Productivity",
  "E-commerce",
]

const integrations = [
  { name: "Salesforce", category: "CRM", description: "Sync contacts, accounts, and opportunities", popular: true },
  { name: "HubSpot", category: "CRM", description: "Unified customer data and marketing automation", popular: true },
  { name: "Zendesk", category: "Help Desk", description: "Seamless ticket management and support", popular: true },
  { name: "Slack", category: "Communication", description: "Real-time notifications and team collaboration", popular: true },
  { name: "Microsoft Teams", category: "Communication", description: "Video calls and team messaging integration", popular: false },
  { name: "Freshdesk", category: "Help Desk", description: "Customer support ticketing system", popular: false },
  { name: "Intercom", category: "Help Desk", description: "Customer messaging platform", popular: true },
  { name: "Google Analytics", category: "Analytics", description: "Track call center performance metrics", popular: false },
  { name: "Mixpanel", category: "Analytics", description: "Product analytics and user tracking", popular: false },
  { name: "Segment", category: "Analytics", description: "Customer data platform", popular: false },
  { name: "Shopify", category: "E-commerce", description: "E-commerce order and customer sync", popular: true },
  { name: "WooCommerce", category: "E-commerce", description: "WordPress e-commerce integration", popular: false },
  { name: "Stripe", category: "E-commerce", description: "Payment processing and billing", popular: true },
  { name: "Notion", category: "Productivity", description: "Documentation and knowledge base", popular: false },
  { name: "Asana", category: "Productivity", description: "Task and project management", popular: false },
  { name: "Jira", category: "Productivity", description: "Issue tracking and development", popular: false },
  { name: "Zapier", category: "Productivity", description: "Connect with 5000+ apps", popular: true },
  { name: "Make", category: "Productivity", description: "Advanced automation workflows", popular: false },
  { name: "Pipedrive", category: "CRM", description: "Sales pipeline management", popular: false },
  { name: "Zoho CRM", category: "CRM", description: "Complete CRM solution", popular: false },
  { name: "ServiceNow", category: "Help Desk", description: "IT service management", popular: false },
  { name: "WhatsApp", category: "Communication", description: "WhatsApp Business messaging", popular: true },
  { name: "Twilio", category: "Communication", description: "Programmable communications", popular: false },
  { name: "Amplitude", category: "Analytics", description: "Product intelligence platform", popular: false },
]

export default function IntegrationsPage() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesSearch = integration.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === "All" || integration.category === activeCategory
    return matchesSearch && matchesCategory
  })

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
              50+ Integrations
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Connect with your favorite tools
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              CallFlow integrates seamlessly with your existing tech stack. 
              Sync data, automate workflows, and create a unified customer experience.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search integrations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories & Grid */}
      <section className="py-12 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border hover:bg-muted"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Integrations Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredIntegrations.map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="group p-5 rounded-xl bg-background border border-border hover:border-accent/50 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center font-bold text-lg">
                    {integration.name.charAt(0)}
                  </div>
                  {integration.popular && (
                    <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent font-medium">
                      Popular
                    </span>
                  )}
                </div>
                <h3 className="font-semibold mb-1">{integration.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {integration.description}
                </p>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                  {integration.category}
                </span>
              </motion.div>
            ))}
          </div>

          {filteredIntegrations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No integrations found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Custom Integration */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">
                Need a custom integration?
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our powerful API and webhook system allows you to build custom integrations 
                with any platform. Our developer team can also help you create bespoke solutions.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "RESTful API with comprehensive documentation",
                  "Real-time webhooks for instant data sync",
                  "OAuth 2.0 authentication",
                  "Dedicated integration support team",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-4">
                <Button className="rounded-full" asChild>
                  <Link href="/api-docs">
                    View API Docs
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="rounded-full" asChild>
                  <Link href="/contact">Request Integration</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary/5 rounded-2xl p-8 border border-border"
            >
              <pre className="text-sm overflow-x-auto">
                <code className="text-muted-foreground">
{`// Example: Create a new call record
const response = await fetch(
  'https://api.callflow.io/v1/calls',
  {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      caller_phone: '+1234567890',
      department: 'support',
      priority: 'high'
    })
  }
);

const call = await response.json();
console.log('Call created:', call.id);`}
                </code>
              </pre>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
