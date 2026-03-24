"use client"

import { motion } from "framer-motion"
import { 
  PhoneOutgoing, Target, TrendingUp, Users, 
  Zap, ArrowRight, Check, Calendar, BarChart3
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const stats = [
  { value: "3x", label: "More Conversations", description: "Compared to manual dialing" },
  { value: "45%", label: "Higher Connect Rate", description: "AI-optimized call timing" },
  { value: "60%", label: "Time Saved", description: "On administrative tasks" },
]

const features = [
  {
    icon: Target,
    title: "Predictive Dialer",
    description: "AI predicts agent availability and automatically dials the next lead, maximizing talk time.",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Call prospects at the optimal time based on timezone, industry, and historical data.",
  },
  {
    icon: Users,
    title: "Lead Prioritization",
    description: "ML-powered scoring identifies your hottest leads so agents focus on the best opportunities.",
  },
  {
    icon: BarChart3,
    title: "Campaign Analytics",
    description: "Track conversion rates, call outcomes, and agent performance in real-time.",
  },
]

const capabilities = [
  "Progressive, predictive, and preview dialing modes",
  "Campaign management with A/B testing",
  "DNC list compliance and scrubbing",
  "Call scripting with dynamic fields",
  "Lead recycling and callback scheduling",
  "Voicemail drop automation",
  "Real-time call monitoring",
  "Agent performance scorecards",
]

export default function OutboundPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-600 text-sm font-medium mb-6">
                <PhoneOutgoing className="h-4 w-4" />
                Outbound Campaigns
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
                Power your{" "}
                <span className="text-green-600">outbound sales</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Supercharge your sales team with intelligent dialers, smart lead prioritization,
                and powerful campaign management tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full bg-green-600 hover:bg-green-700" asChild>
                  <Link href="/signup">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full" asChild>
                  <Link href="/contact">Request Demo</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl p-8 border border-border">
                <div className="bg-background rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-medium">Campaign: Q1 Outreach</span>
                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-xs font-medium">
                      Active
                    </span>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">2,847 / 5,000 leads</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: "57%" }} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-secondary rounded-xl">
                      <div className="text-2xl font-bold text-green-600">342</div>
                      <div className="text-xs text-muted-foreground">Conversations Today</div>
                    </div>
                    <div className="p-4 bg-secondary rounded-xl">
                      <div className="text-2xl font-bold text-blue-600">23%</div>
                      <div className="text-xs text-muted-foreground">Connect Rate</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg">
                      <span className="text-sm font-medium text-green-700">Appointments Set</span>
                      <span className="font-bold text-green-700">47</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                      <span className="text-sm">Callbacks Scheduled</span>
                      <span className="font-medium">89</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8"
              >
                <div className="text-6xl font-bold text-green-600 mb-2">{stat.value}</div>
                <div className="text-xl font-semibold mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Intelligent outbound tools</h2>
            <p className="text-muted-foreground">
              Everything your sales team needs to connect with more prospects and close more deals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-background border border-border hover:border-green-500/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">
                Built for high-performance sales teams
              </h2>
              <p className="text-muted-foreground mb-8">
                Our outbound platform is designed to maximize agent productivity and campaign ROI
                with compliance built in from the ground up.
              </p>
              <div className="space-y-3">
                {capabilities.map((capability) => (
                  <div key={capability} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{capability}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-background rounded-2xl p-8 border border-border"
            >
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="h-6 w-6 text-green-600" />
                <span className="font-semibold">Conversion Funnel</span>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Leads Loaded", value: 5000, width: "100%" },
                  { label: "Attempted", value: 2847, width: "57%" },
                  { label: "Connected", value: 654, width: "23%" },
                  { label: "Qualified", value: 198, width: "30%" },
                  { label: "Appointments", value: 47, width: "24%" },
                ].map((stage, index) => (
                  <div key={stage.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{stage.label}</span>
                      <span className="font-medium">{stage.value.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: stage.width }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="h-full bg-green-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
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
            className="text-center bg-green-600 text-white rounded-3xl p-12 lg:p-16"
          >
            <Zap className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to supercharge your outbound?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              See how CallFlow can help your team connect with more prospects and close more deals.
            </p>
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
          </motion.div>
        </div>
      </section>
    </div>
  )
}
