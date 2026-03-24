"use client"

import { motion } from "framer-motion"
import { 
  HelpCircle, Search, MessageSquare, Phone, Mail, 
  FileText, Video, Users, ArrowRight, Clock
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const supportOptions = [
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our support team in real-time",
    availability: "24/7",
    action: "Start Chat",
    href: "#",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak with a support specialist",
    availability: "Mon-Fri 9am-6pm EST",
    action: "Call Now",
    href: "tel:+18001234567",
    color: "bg-green-500/10 text-green-600",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help via email within 24 hours",
    availability: "< 24hr response",
    action: "Send Email",
    href: "mailto:support@callflow.io",
    color: "bg-purple-500/10 text-purple-600",
  },
]

const resources = [
  {
    icon: FileText,
    title: "Documentation",
    description: "Comprehensive guides and tutorials",
    href: "/docs",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video walkthroughs",
    href: "#",
  },
  {
    icon: Users,
    title: "Community Forum",
    description: "Connect with other CallFlow users",
    href: "#",
  },
]

const faqs = [
  {
    question: "How do I add a new phone number?",
    answer: "Navigate to Settings > Phone Numbers > Add Number. You can choose from local, toll-free, or international numbers. Numbers are provisioned instantly and can be configured for inbound, outbound, or both.",
  },
  {
    question: "How do I set up call routing?",
    answer: "Go to Call Center > Routing Rules to create routing rules. You can route based on time of day, caller location, IVR selections, or agent skills. Use the visual flow builder for complex routing scenarios.",
  },
  {
    question: "Can I integrate with my CRM?",
    answer: "Yes! CallFlow integrates with 50+ CRMs including Salesforce, HubSpot, and Zendesk. Go to Integrations in your dashboard to connect your CRM. Screen pops and automatic logging are included.",
  },
  {
    question: "How do I export call recordings?",
    answer: "Call recordings can be exported from the Calls page. Select the calls you want to export, click Export, and choose your format (MP3 or WAV). For bulk exports, use our API or set up automatic exports to cloud storage.",
  },
  {
    question: "What is the uptime SLA?",
    answer: "We guarantee 99.99% uptime for all paid plans. Enterprise customers receive a custom SLA with financial credits for any downtime. Check our status page at status.callflow.io for real-time system status.",
  },
  {
    question: "How do I train my virtual assistant?",
    answer: "Go to AI > Virtual Assistants > Training. You can add FAQs, upload documents, or record example conversations. The AI learns from each interaction and improves over time. Use the testing simulator before deploying.",
  },
  {
    question: "Can I use my own phone carrier?",
    answer: "Yes, CallFlow supports BYOC (Bring Your Own Carrier). Go to Settings > Carriers to configure your SIP trunk. We support most major carriers and can help with configuration during onboarding.",
  },
  {
    question: "How is billing calculated?",
    answer: "Billing is based on the number of agents and included minutes per plan. Overage minutes are billed at competitive rates. You can view detailed usage and billing in Settings > Billing. Annual plans receive a 20% discount.",
  },
]

const popularTopics = [
  "Getting started guide",
  "Agent setup & permissions",
  "Call quality troubleshooting",
  "API integration help",
  "Billing questions",
  "Security & compliance",
]

export default function HelpPage() {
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
              <HelpCircle className="h-4 w-4 text-accent" />
              Help Center
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
              How can we help you today?
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Search our knowledge base or get in touch with our support team.
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Describe your issue or search..."
                className="pl-12 pr-4 py-6 text-lg rounded-full bg-background"
              />
            </div>

            {/* Popular Topics */}
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {popularTopics.map((topic) => (
                <Link
                  key={topic}
                  href="#"
                  className="px-3 py-1.5 rounded-full bg-background text-sm text-muted-foreground hover:text-foreground border border-border hover:border-accent/50 transition-colors"
                >
                  {topic}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-8 text-center"
          >
            Get in Touch
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {supportOptions.map((option, index) => {
              const Icon = option.icon
              return (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-background border border-border text-center"
                >
                  <div className={`w-14 h-14 rounded-2xl ${option.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-semibold mb-2">{option.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {option.description}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1 mb-4">
                    <Clock className="h-3 w-3" />
                    {option.availability}
                  </p>
                  <Button className="rounded-full w-full" asChild>
                    <Link href={option.href}>{option.action}</Link>
                  </Button>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Quick answers to common questions
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-background rounded-xl border border-border px-6"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-8 text-center"
          >
            Self-Service Resources
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {resources.map((resource, index) => {
              const Icon = resource.icon
              return (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={resource.href}>
                    <div className="group p-6 rounded-2xl bg-secondary/50 hover:bg-secondary transition-colors text-center">
                      <Icon className="h-8 w-8 mx-auto mb-3 text-accent" />
                      <h3 className="font-semibold mb-1">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {resource.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Still Need Help */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-xl mx-auto"
          >
            <h2 className="text-2xl font-bold mb-4">Still need help?</h2>
            <p className="text-muted-foreground mb-6">
              Our support team is here to help. Submit a ticket and we&apos;ll get back to you as soon as possible.
            </p>
            <Button className="rounded-full" asChild>
              <Link href="/contact">
                Submit a Ticket
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
