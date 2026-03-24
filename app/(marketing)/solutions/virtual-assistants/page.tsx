"use client"

import { motion } from "framer-motion"
import { 
  Bot, Clock, Globe, Zap, ArrowRight, Check, 
  MessageSquare, Mic, Brain, Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const capabilities = [
  {
    icon: MessageSquare,
    title: "Natural Conversations",
    description: "Advanced NLU understands context, intent, and sentiment for human-like interactions.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Handle customer inquiries around the clock without staffing concerns.",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Communicate in 40+ languages with native-level fluency and cultural awareness.",
  },
  {
    icon: Brain,
    title: "Continuous Learning",
    description: "AI improves with every conversation, becoming more accurate over time.",
  },
]

const useCases = [
  "Appointment scheduling and reminders",
  "FAQ and knowledge base queries",
  "Order status and tracking",
  "Account balance inquiries",
  "Payment processing",
  "Lead qualification",
  "Survey collection",
  "Callback scheduling",
]

const metrics = [
  { value: "85%", label: "Containment Rate", description: "Issues resolved without agent" },
  { value: "< 1s", label: "Response Time", description: "Instant answers 24/7" },
  { value: "40%", label: "Cost Reduction", description: "In support operations" },
]

export default function VirtualAssistantsPage() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 text-sm font-medium mb-6">
                <Bot className="h-4 w-4" />
                AI Virtual Assistants
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
                Intelligent{" "}
                <span className="text-purple-600">AI assistants</span>{" "}
                that never sleep
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Deploy conversational AI that handles routine inquiries with human-like understanding,
                freeing your agents for complex interactions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full bg-purple-600 hover:bg-purple-700" asChild>
                  <Link href="/signup">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full" asChild>
                  <Link href="/contact">See Demo</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl p-8 border border-border">
                <div className="bg-background rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium">CallFlow Assistant</div>
                      <div className="text-xs text-green-600 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                        Online
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <div className="bg-purple-500 text-white px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%]">
                        <p className="text-sm">I need to check my order status</p>
                      </div>
                    </div>
                    <div className="flex">
                      <div className="bg-secondary px-4 py-2 rounded-2xl rounded-tl-sm max-w-[80%]">
                        <p className="text-sm">Of course! I can help with that. Could you please provide your order number or the email address associated with your order?</p>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-purple-500 text-white px-4 py-2 rounded-2xl rounded-tr-sm">
                        <p className="text-sm">Order #12345</p>
                      </div>
                    </div>
                    <div className="flex">
                      <div className="bg-secondary px-4 py-2 rounded-2xl rounded-tl-sm max-w-[80%]">
                        <p className="text-sm">Your order shipped yesterday and is expected to arrive by Friday, March 7th. Would you like the tracking link?</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 p-3 bg-secondary/50 rounded-xl">
                    <Mic className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Type a message or speak...</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-background border border-border"
              >
                <div className="text-5xl font-bold text-purple-600 mb-2">{metric.value}</div>
                <div className="text-lg font-semibold mb-2">{metric.label}</div>
                <div className="text-sm text-muted-foreground">{metric.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Powered by advanced AI</h2>
            <p className="text-muted-foreground">
              Our virtual assistants combine the latest in natural language processing with
              deep industry expertise.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon
              return (
                <motion.div
                  key={capability.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-background border border-border hover:border-purple-500/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{capability.title}</h3>
                      <p className="text-sm text-muted-foreground">{capability.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 text-sm font-medium mb-4">
                <Sparkles className="h-4 w-4" />
                Use Cases
              </div>
              <h2 className="text-3xl font-bold mb-6">
                Automate any conversation
              </h2>
              <p className="text-muted-foreground mb-8">
                From simple FAQs to complex transactions, our AI assistants handle it all
                with accuracy and empathy.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-purple-600 flex-shrink-0" />
                    <span className="text-sm">{useCase}</span>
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
              <h3 className="font-semibold mb-6">How it works</h3>
              <div className="space-y-6">
                {[
                  { step: "1", title: "Customer calls", desc: "AI answers instantly, 24/7" },
                  { step: "2", title: "Intent identified", desc: "NLU understands the request" },
                  { step: "3", title: "Action taken", desc: "Query database, process request" },
                  { step: "4", title: "Resolution", desc: "Customer gets answer or transfers to agent" },
                ].map((item, index) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-muted-foreground">{item.desc}</div>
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
            className="text-center bg-purple-600 text-white rounded-3xl p-12 lg:p-16"
          >
            <Bot className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to deploy your AI assistant?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Get started in minutes with our no-code bot builder or work with our team for custom solutions.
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
