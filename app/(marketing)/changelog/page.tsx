"use client"

import { motion } from "framer-motion"
import { Sparkles, Bug, Zap, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const changelog = [
  {
    version: "2.4.0",
    date: "March 1, 2026",
    title: "AI Voice Analytics",
    description: "Introducing real-time voice sentiment analysis powered by our new AI engine.",
    changes: [
      { type: "feature", text: "Real-time sentiment detection during calls" },
      { type: "feature", text: "Automatic call transcription with speaker identification" },
      { type: "feature", text: "Keyword and phrase spotting alerts" },
      { type: "improvement", text: "50% faster call routing decisions" },
      { type: "fix", text: "Fixed timezone issues in scheduling" },
    ],
  },
  {
    version: "2.3.2",
    date: "February 15, 2026",
    title: "Performance & Security Updates",
    description: "Major performance improvements and security enhancements.",
    changes: [
      { type: "improvement", text: "Dashboard loads 3x faster" },
      { type: "improvement", text: "Reduced API response times by 40%" },
      { type: "security", text: "Added support for hardware security keys" },
      { type: "security", text: "Enhanced encryption for call recordings" },
      { type: "fix", text: "Resolved rare audio quality issues" },
    ],
  },
  {
    version: "2.3.0",
    date: "January 28, 2026",
    title: "Team Collaboration Suite",
    description: "New features to help your team work better together.",
    changes: [
      { type: "feature", text: "In-app team messaging and mentions" },
      { type: "feature", text: "Warm call transfers with context sharing" },
      { type: "feature", text: "Supervisor silent monitoring mode" },
      { type: "feature", text: "Shared call notes and tags" },
      { type: "improvement", text: "Redesigned agent dashboard" },
    ],
  },
  {
    version: "2.2.0",
    date: "December 10, 2025",
    title: "Integrations Expansion",
    description: "15 new integrations and improved webhook system.",
    changes: [
      { type: "feature", text: "Salesforce bi-directional sync" },
      { type: "feature", text: "Microsoft Teams calling integration" },
      { type: "feature", text: "Custom webhook templates" },
      { type: "improvement", text: "OAuth 2.0 for all integrations" },
      { type: "fix", text: "HubSpot contact sync reliability" },
    ],
  },
  {
    version: "2.1.0",
    date: "November 5, 2025",
    title: "Advanced Reporting",
    description: "New analytics capabilities and custom report builder.",
    changes: [
      { type: "feature", text: "Custom report builder with drag-and-drop" },
      { type: "feature", text: "Scheduled report delivery via email" },
      { type: "feature", text: "Comparative period analysis" },
      { type: "improvement", text: "Export reports to PDF, CSV, Excel" },
      { type: "fix", text: "Chart rendering on mobile devices" },
    ],
  },
]

const typeConfig = {
  feature: { icon: Sparkles, color: "text-blue-600 bg-blue-500/10", label: "New" },
  improvement: { icon: Zap, color: "text-amber-600 bg-amber-500/10", label: "Improved" },
  fix: { icon: Bug, color: "text-green-600 bg-green-500/10", label: "Fixed" },
  security: { icon: Shield, color: "text-red-600 bg-red-500/10", label: "Security" },
}

export default function ChangelogPage() {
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
              <Sparkles className="h-4 w-4 text-accent" />
              Changelog
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              What&apos;s new in CallFlow
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Stay up to date with the latest features, improvements, and fixes.
              We ship updates every two weeks.
            </p>
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="https://twitter.com/callflow" target="_blank">
                Follow for Updates
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Changelog */}
      <section className="py-12 pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {changelog.map((release, index) => (
              <motion.div
                key={release.version}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative mb-12 md:mb-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-primary md:-translate-x-1/2 -translate-x-1/2" />

                {/* Content */}
                <div className="ml-6 md:ml-0 md:w-[calc(50%-2rem)] md:odd:ml-auto md:even:mr-auto md:odd:pl-8 md:even:pr-8 md:even:text-right">
                  <div className={`bg-background rounded-2xl border border-border p-6 ${index % 2 === 0 ? 'md:text-left' : 'md:text-left'}`}>
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span className="text-sm font-bold px-3 py-1 rounded-full bg-primary text-primary-foreground">
                        v{release.version}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {release.date}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{release.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {release.description}
                    </p>
                    <ul className="space-y-2">
                      {release.changes.map((change, changeIndex) => {
                        const config = typeConfig[change.type as keyof typeof typeConfig]
                        const Icon = config.icon
                        return (
                          <li
                            key={changeIndex}
                            className="flex items-start gap-2 text-sm"
                          >
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                              <Icon className="h-3 w-3" />
                              {config.label}
                            </span>
                            <span className="text-left">{change.text}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Looking for older releases?
            </p>
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="https://github.com/callflow/releases" target="_blank">
                View Full History
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
