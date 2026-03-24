"use client"

import { motion } from "framer-motion"
import { Code2, Key, Webhook, BookOpen, ArrowRight, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useState } from "react"

const endpoints = [
  {
    method: "GET",
    path: "/v1/calls",
    description: "List all calls with pagination and filtering",
    methodColor: "bg-green-500/10 text-green-600",
  },
  {
    method: "POST",
    path: "/v1/calls",
    description: "Create a new call record",
    methodColor: "bg-blue-500/10 text-blue-600",
  },
  {
    method: "GET",
    path: "/v1/calls/:id",
    description: "Retrieve a specific call by ID",
    methodColor: "bg-green-500/10 text-green-600",
  },
  {
    method: "PATCH",
    path: "/v1/calls/:id",
    description: "Update call details or status",
    methodColor: "bg-amber-500/10 text-amber-600",
  },
  {
    method: "GET",
    path: "/v1/agents",
    description: "List all agents with their status",
    methodColor: "bg-green-500/10 text-green-600",
  },
  {
    method: "POST",
    path: "/v1/agents/:id/status",
    description: "Update agent availability status",
    methodColor: "bg-blue-500/10 text-blue-600",
  },
  {
    method: "GET",
    path: "/v1/analytics/overview",
    description: "Get call center analytics summary",
    methodColor: "bg-green-500/10 text-green-600",
  },
  {
    method: "POST",
    path: "/v1/webhooks",
    description: "Register a new webhook endpoint",
    methodColor: "bg-blue-500/10 text-blue-600",
  },
]

const codeExamples = {
  curl: `curl -X GET "https://api.callflow.io/v1/calls" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
  javascript: `const response = await fetch('https://api.callflow.io/v1/calls', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const { data, pagination } = await response.json();
console.log(\`Found \${pagination.total} calls\`);`,
  python: `import requests

response = requests.get(
    'https://api.callflow.io/v1/calls',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    }
)

data = response.json()
print(f"Found {data['pagination']['total']} calls")`,
}

const features = [
  {
    icon: Key,
    title: "Authentication",
    description: "Secure API key and OAuth 2.0 authentication methods",
  },
  {
    icon: Webhook,
    title: "Webhooks",
    description: "Real-time event notifications for call status changes",
  },
  {
    icon: Code2,
    title: "SDKs",
    description: "Official client libraries for JavaScript, Python, and more",
  },
  {
    icon: BookOpen,
    title: "Documentation",
    description: "Comprehensive guides with examples and tutorials",
  },
]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={copy}
      className="absolute top-3 right-3 p-2 rounded-lg bg-background/80 hover:bg-background transition-colors"
    >
      {copied ? (
        <Check className="h-4 w-4 text-green-600" />
      ) : (
        <Copy className="h-4 w-4 text-muted-foreground" />
      )}
    </button>
  )
}

export default function ApiDocsPage() {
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
              <Code2 className="h-4 w-4 text-accent" />
              Developer API
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Build powerful integrations
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our RESTful API gives you complete control over your call center operations.
              Integrate CallFlow with your existing tools and workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="rounded-full" asChild>
                <Link href="https://docs.callflow.io" target="_blank">
                  Full Documentation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full" asChild>
                <Link href="/signup">Get API Key</Link>
              </Button>
            </div>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-secondary/50 text-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Quick Start</h2>
            <p className="text-muted-foreground">
              Get started with a simple API call
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="max-w-3xl mx-auto"
          >
            <Tabs defaultValue="javascript" className="w-full">
              <TabsList className="w-full justify-start bg-background border border-border rounded-xl p-1 mb-4">
                <TabsTrigger value="javascript" className="rounded-lg">JavaScript</TabsTrigger>
                <TabsTrigger value="python" className="rounded-lg">Python</TabsTrigger>
                <TabsTrigger value="curl" className="rounded-lg">cURL</TabsTrigger>
              </TabsList>
              {Object.entries(codeExamples).map(([lang, code]) => (
                <TabsContent key={lang} value={lang}>
                  <div className="relative rounded-xl bg-primary text-primary-foreground p-6 overflow-x-auto">
                    <CopyButton text={code} />
                    <pre className="text-sm">
                      <code>{code}</code>
                    </pre>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </div>
      </section>

      {/* Endpoints */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">API Endpoints</h2>
            <p className="text-muted-foreground">
              Core endpoints to get you started
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="max-w-3xl mx-auto space-y-3"
          >
            {endpoints.map((endpoint, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border hover:border-accent/50 transition-colors"
              >
                <span className={`px-3 py-1 rounded-lg text-xs font-bold ${endpoint.methodColor}`}>
                  {endpoint.method}
                </span>
                <code className="font-mono text-sm">{endpoint.path}</code>
                <span className="text-sm text-muted-foreground ml-auto hidden sm:block">
                  {endpoint.description}
                </span>
              </div>
            ))}
          </motion.div>

          <div className="text-center mt-8">
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="https://docs.callflow.io/api" target="_blank">
                View All Endpoints
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
