"use client"

import { motion } from "framer-motion"
import { BookOpen, ArrowRight, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const featuredPost = {
  title: "The Future of AI in Customer Service: 2026 Trends",
  excerpt: "Discover how artificial intelligence is reshaping customer service and what it means for your business in the coming years.",
  author: { name: "Sarah Chen", role: "Head of Product" },
  date: "March 1, 2026",
  readTime: "8 min read",
  category: "AI & Technology",
  slug: "future-of-ai-customer-service-2026",
}

const posts = [
  {
    title: "How to Reduce Average Handle Time Without Sacrificing Quality",
    excerpt: "Learn practical strategies to improve efficiency while maintaining excellent customer experiences.",
    author: { name: "Michael Torres", role: "Customer Success" },
    date: "February 28, 2026",
    readTime: "5 min read",
    category: "Best Practices",
    slug: "reduce-average-handle-time",
  },
  {
    title: "Building a World-Class Remote Call Center Team",
    excerpt: "Tips for hiring, training, and managing remote agents in the modern workplace.",
    author: { name: "Emily Watson", role: "VP of Operations" },
    date: "February 25, 2026",
    readTime: "7 min read",
    category: "Management",
    slug: "remote-call-center-team",
  },
  {
    title: "The Complete Guide to Call Center Metrics",
    excerpt: "Understanding and optimizing the KPIs that matter most for your support team.",
    author: { name: "David Kim", role: "Data Analyst" },
    date: "February 20, 2026",
    readTime: "10 min read",
    category: "Analytics",
    slug: "call-center-metrics-guide",
  },
  {
    title: "Voice Analytics: Turning Conversations into Insights",
    excerpt: "How speech analytics can help you understand customer sentiment and improve outcomes.",
    author: { name: "Sarah Chen", role: "Head of Product" },
    date: "February 15, 2026",
    readTime: "6 min read",
    category: "AI & Technology",
    slug: "voice-analytics-insights",
  },
  {
    title: "5 Common Call Routing Mistakes (And How to Fix Them)",
    excerpt: "Avoid these pitfalls to ensure customers reach the right agent every time.",
    author: { name: "James Lee", role: "Solutions Architect" },
    date: "February 10, 2026",
    readTime: "4 min read",
    category: "Best Practices",
    slug: "call-routing-mistakes",
  },
  {
    title: "Customer Experience Trends Shaping 2026",
    excerpt: "Stay ahead of the curve with these emerging CX trends and technologies.",
    author: { name: "Emily Watson", role: "VP of Operations" },
    date: "February 5, 2026",
    readTime: "8 min read",
    category: "Industry Trends",
    slug: "cx-trends-2026",
  },
]

const categories = [
  "All Posts",
  "AI & Technology",
  "Best Practices",
  "Management",
  "Analytics",
  "Industry Trends",
]

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm font-medium mb-6">
              <BookOpen className="h-4 w-4 text-accent" />
              Blog
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
              Insights for modern call centers
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Expert advice, industry trends, and best practices to help you deliver
              exceptional customer experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link href={`/blog/${featuredPost.slug}`}>
              <div className="group relative rounded-3xl bg-primary text-primary-foreground p-8 lg:p-12 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
                <div className="relative z-10 max-w-2xl">
                  <span className="inline-flex px-3 py-1 rounded-full bg-white/20 text-sm font-medium mb-4">
                    Featured
                  </span>
                  <span className="ml-2 text-sm text-primary-foreground/70">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-2xl lg:text-4xl font-bold mb-4 group-hover:underline">
                    {featuredPost.title}
                  </h2>
                  <p className="text-primary-foreground/80 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-primary-foreground/70">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {featuredPost.author.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </span>
                    <span>{featuredPost.date}</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-muted"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="group h-full p-6 rounded-2xl bg-background border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                    <span className="text-xs font-medium text-accent mb-3 block">
                      {post.category}
                    </span>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                      <span>{post.author.name}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="rounded-full">
              Load More Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-xl mx-auto"
          >
            <h2 className="text-2xl font-bold mb-4">Stay in the loop</h2>
            <p className="text-muted-foreground mb-6">
              Get the latest articles and insights delivered to your inbox weekly.
            </p>
            <form className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-full border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button type="submit" className="rounded-full">
                Subscribe
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
