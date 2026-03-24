import { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  email: string
  password: string
  name: string
  role: "user" | "admin" | "agent"
  company?: string
  phone?: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Agent {
  _id?: ObjectId
  userId: ObjectId
  status: "online" | "offline" | "busy" | "break"
  department: string
  skills: string[]
  rating: number
  callsHandled: number
  avgCallDuration: number
  createdAt: Date
  updatedAt: Date
}

export interface Call {
  _id?: ObjectId
  callerId: string
  callerName: string
  callerPhone: string
  agentId?: ObjectId
  agentName?: string
  department: string
  status: "queued" | "in-progress" | "completed" | "missed" | "transferred"
  duration: number
  waitTime: number
  recordingUrl?: string
  transcript?: string
  sentiment?: "positive" | "neutral" | "negative"
  satisfactionRating?: number
  notes?: string
  tags: string[]
  createdAt: Date
  endedAt?: Date
}

export interface Contact {
  _id?: ObjectId
  name: string
  email: string
  phone?: string
  company?: string
  message: string
  status: "new" | "contacted" | "converted" | "closed"
  source: string
  createdAt: Date
}

export interface BlogPost {
  _id?: ObjectId
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  author: {
    name: string
    avatar: string
    role: string
  }
  category: string
  tags: string[]
  published: boolean
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface JobPosting {
  _id?: ObjectId
  title: string
  slug: string
  department: string
  location: string
  type: "full-time" | "part-time" | "contract" | "remote"
  description: string
  requirements: string[]
  benefits: string[]
  salary?: {
    min: number
    max: number
    currency: string
  }
  active: boolean
  createdAt: Date
  updatedAt: Date
}

export interface WaitlistEntry {
  _id?: ObjectId
  email: string
  name?: string
  company?: string
  plan: string
  createdAt: Date
}

export interface Testimonial {
  _id?: ObjectId
  name: string
  company: string
  role: string
  content: string
  avatar: string
  rating: number
  featured: boolean
  createdAt: Date
}
