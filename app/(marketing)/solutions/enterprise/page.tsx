"use client"

import { motion } from "framer-motion"
import { 
  Building2, Shield, Globe, Users, Zap, ArrowRight, Check,
  Lock, Server, Headphones, FileCheck
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II, HIPAA, and GDPR compliant with end-to-end encryption.",
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description: "Deploy across 20+ regions with 99.99% uptime SLA guarantee.",
  },
  {
    icon: Server,
    title: "Dedicated Resources",
    description: "Private cloud deployment options with dedicated infrastructure.",
  },
  {
    icon: Users,
    title: "Unlimited Scale",
    description: "From 100 to 100,000 agents with linear performance.",
  },
]

const security = [
  "SOC 2 Type II certified",
  "HIPAA compliant",
  "GDPR compliant",
  "PCI DSS Level 1",
  "End-to-end encryption",
  "SSO/SAML integration",
  "Role-based access control",
  "Audit logging",
]

const services = [
  {
    icon: Headphones,
    title: "24/7 Premium Support",
    description: "Dedicated support team with < 1 hour response time",
  },
  {
    icon: Users,
    title: "Customer Success Manager",
    description: "Personal CSM to ensure your success with CallFlow",
  },
  {
    icon: FileCheck,
    title: "Custom Implementation",
    description: "White-glove onboarding and integration services",
  },
  {
    icon: Lock,
    title: "Security Reviews",
    description: "Regular security assessments and compliance audits",
  },
]

const logos = [
  "Fortune 500 Tech",
  "Global Bank",
  "Healthcare Leader",
  "Retail Giant",
  "Insurance Co",
  "Telecom Provider",
]

export default function EnterprisePage() {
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-600 text-sm font-medium mb-6">
              <Building2 className="h-4 w-4" />
              Enterprise
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Built for the world&apos;s largest{" "}
              <span className="text-amber-600">organizations</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Enterprise-grade security, unlimited scalability, and dedicated support
              for organizations that demand the best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="rounded-full bg-amber-600 hover:bg-amber-700" asChild>
                <Link href="/contact">
                  Contact Sales
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </motion.div>

          {/* Trust Logos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16"
          >
            <p className="text-center text-sm text-muted-foreground mb-8">
              Trusted by industry leaders
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              {logos.map((logo) => (
                <div
                  key={logo}
                  className="px-6 py-3 rounded-lg bg-secondary text-muted-foreground font-medium"
                >
                  {logo}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-background border border-border"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-amber-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-sm font-medium mb-4">
                <Shield className="h-4 w-4" />
                Security First
              </div>
              <h2 className="text-3xl font-bold mb-6">
                Enterprise-grade security & compliance
              </h2>
              <p className="text-muted-foreground mb-8">
                We take security seriously. CallFlow is built from the ground up with security
                and compliance in mind, meeting the strictest enterprise requirements.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {security.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Button className="mt-8 rounded-full" variant="outline" asChild>
                <Link href="/security">
                  View Security Documentation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: "Uptime SLA", value: "99.99%" },
                { label: "Data Centers", value: "20+" },
                { label: "Encryption", value: "AES-256" },
                { label: "Response Time", value: "< 1hr" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl bg-secondary text-center"
                >
                  <div className="text-3xl font-bold text-amber-600 mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">White-glove service</h2>
            <p className="text-muted-foreground">
              Enterprise customers receive dedicated support and services to ensure success.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-background border border-border"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{service.title}</h3>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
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
            <Building2 className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Let&apos;s discuss your enterprise needs
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Our enterprise team is ready to help you design a solution that meets your
              specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-full"
                asChild
              >
                <Link href="/contact">
                  Contact Sales
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
