"use client"

import { motion } from "framer-motion"
import { 
  PhoneIncoming, Clock, Users, BarChart3, Headphones, 
  Zap, Shield, ArrowRight, Check, MessageSquare
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const benefits = [
  {
    icon: Clock,
    title: "Reduce Wait Times",
    description: "AI-powered routing gets customers to the right agent in under 30 seconds.",
    stat: "87%",
    statLabel: "Faster Response",
  },
  {
    icon: Users,
    title: "First Call Resolution",
    description: "Smart context sharing ensures agents have all the information they need.",
    stat: "94%",
    statLabel: "FCR Rate",
  },
  {
    icon: BarChart3,
    title: "Real-time Insights",
    description: "Monitor queue health, agent performance, and customer satisfaction live.",
    stat: "360°",
    statLabel: "Visibility",
  },
]

const features = [
  "Intelligent call routing based on skills and availability",
  "IVR with natural language understanding",
  "Call queue management with priority handling",
  "Real-time supervisor dashboards",
  "Automatic call distribution (ACD)",
  "Skills-based routing",
  "VIP customer recognition",
  "Overflow handling to backup teams",
  "Call recording and quality monitoring",
  "Post-call surveys and CSAT tracking",
]

const useCases = [
  {
    title: "Customer Support",
    description: "Handle product questions, troubleshooting, and account inquiries efficiently.",
    icon: Headphones,
  },
  {
    title: "Technical Help Desk",
    description: "Route technical issues to specialized agents based on product and expertise.",
    icon: Zap,
  },
  {
    title: "Order Management",
    description: "Process orders, returns, and shipping inquiries with integrated data.",
    icon: MessageSquare,
  },
]

export default function InboundPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 text-sm font-medium mb-6">
                <PhoneIncoming className="h-4 w-4" />
                Inbound Support
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
                Deliver exceptional{" "}
                <span className="text-blue-600">inbound support</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Transform every incoming call into an opportunity to delight customers.
                Our AI-powered platform ensures fast resolutions and happy customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full" asChild>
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
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl p-8 border border-border">
                <div className="bg-background rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-medium">Live Queue Status</span>
                    <span className="flex items-center gap-2 text-sm text-green-600">
                      <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                      All Systems Operational
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-secondary rounded-xl">
                      <div className="text-3xl font-bold text-blue-600">12</div>
                      <div className="text-xs text-muted-foreground">In Queue</div>
                    </div>
                    <div className="text-center p-4 bg-secondary rounded-xl">
                      <div className="text-3xl font-bold text-green-600">24</div>
                      <div className="text-xs text-muted-foreground">Agents Active</div>
                    </div>
                    <div className="text-center p-4 bg-secondary rounded-xl">
                      <div className="text-3xl font-bold text-amber-600">28s</div>
                      <div className="text-xs text-muted-foreground">Avg Wait</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {["Sales", "Support", "Billing"].map((dept) => (
                      <div key={dept} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                        <span className="text-sm font-medium">{dept}</span>
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${Math.random() * 60 + 20}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-8 rounded-2xl bg-background border border-border"
                >
                  <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-5xl font-bold text-blue-600 mb-2">{benefit.stat}</div>
                  <div className="text-sm text-muted-foreground mb-4">{benefit.statLabel}</div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">
                Everything you need for inbound excellence
              </h2>
              <p className="text-muted-foreground mb-8">
                Our comprehensive inbound solution gives your team the tools to handle
                any call volume while maintaining exceptional service quality.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0  mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon
                return (
                  <div
                    key={useCase.title}
                    className="p-6 rounded-2xl bg-secondary/50 border border-border hover:border-blue-500/50 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{useCase.title}</h3>
                        <p className="text-sm text-muted-foreground">{useCase.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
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
            className="text-center bg-blue-600 text-white rounded-3xl p-12 lg:p-16"
          >
            <Shield className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to transform your inbound support?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Join thousands of companies delivering exceptional customer experiences with CallFlow.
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
