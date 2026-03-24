"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  Plus,
  MoreVertical,
  Phone,
  Mail,
  Clock,
  Star,
  TrendingUp,
  Headphones,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const agents = [
  {
    id: 1,
    name: "Sarah Mitchell",
    email: "sarah.m@callflow.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    role: "Senior Agent",
    department: "Sales",
    status: "online",
    callsToday: 48,
    avgHandleTime: "4:12",
    satisfaction: 98,
    totalCalls: 2450,
    startDate: "Jan 2023",
  },
  {
    id: 2,
    name: "Mike Rodriguez",
    email: "mike.r@callflow.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    role: "Agent",
    department: "Support",
    status: "on-call",
    callsToday: 45,
    avgHandleTime: "3:58",
    satisfaction: 96,
    totalCalls: 1890,
    startDate: "Mar 2023",
  },
  {
    id: 3,
    name: "Emma Liu",
    email: "emma.l@callflow.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    role: "Team Lead",
    department: "Technical",
    status: "online",
    callsToday: 42,
    avgHandleTime: "4:45",
    satisfaction: 97,
    totalCalls: 3120,
    startDate: "Oct 2022",
  },
  {
    id: 4,
    name: "Alex Thompson",
    email: "alex.t@callflow.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
    role: "Agent",
    department: "Billing",
    status: "break",
    callsToday: 39,
    avgHandleTime: "5:02",
    satisfaction: 94,
    totalCalls: 1560,
    startDate: "Jun 2023",
  },
  {
    id: 5,
    name: "Jessica Chen",
    email: "jessica.c@callflow.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
    role: "Senior Agent",
    department: "Sales",
    status: "online",
    callsToday: 51,
    avgHandleTime: "3:45",
    satisfaction: 99,
    totalCalls: 2780,
    startDate: "Feb 2023",
  },
  {
    id: 6,
    name: "David Park",
    email: "david.p@callflow.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    role: "Agent",
    department: "Support",
    status: "offline",
    callsToday: 0,
    avgHandleTime: "4:30",
    satisfaction: 92,
    totalCalls: 980,
    startDate: "Sep 2023",
  },
]

const stats = [
  {
    title: "Total Agents",
    value: "24",
    icon: Headphones,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Online Now",
    value: "18",
    icon: Phone,
    color: "bg-green-500/10 text-green-600",
  },
  {
    title: "Avg. Satisfaction",
    value: "96%",
    icon: Star,
    color: "bg-yellow-500/10 text-yellow-600",
  },
  {
    title: "Avg. Handle Time",
    value: "4:15",
    icon: Clock,
    color: "bg-purple-500/10 text-purple-600",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function AgentsPage() {
  const [view, setView] = useState<"grid" | "list">("grid")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "on-call":
        return "bg-blue-500"
      case "break":
        return "bg-yellow-500"
      case "offline":
        return "bg-gray-400"
      default:
        return "bg-gray-400"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500/10 text-green-600"
      case "on-call":
        return "bg-blue-500/10 text-blue-600"
      case "break":
        return "bg-yellow-500/10 text-yellow-600"
      case "offline":
        return "bg-gray-500/10 text-gray-600"
      default:
        return "bg-gray-500/10 text-gray-600"
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Agents</h1>
          <p className="text-muted-foreground">Manage and monitor your call center agents</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Agent
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={stat.title}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className={`rounded-lg p-3 ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search agents..." className="pl-10" />
              </div>
              <div className="flex items-center gap-3">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="on-call">On Call</SelectItem>
                    <SelectItem value="break">Break</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Agents Grid */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, index) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="h-14 w-14">
                        <AvatarImage src={agent.avatar} alt={agent.name} />
                        <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span
                        className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-card ${getStatusColor(
                          agent.status
                        )}`}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold">{agent.name}</h3>
                      <p className="text-sm text-muted-foreground">{agent.role}</p>
                      <Badge variant="outline" className="mt-1">
                        {agent.department}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Profile</DropdownMenuItem>
                      <DropdownMenuItem>Edit Agent</DropdownMenuItem>
                      <DropdownMenuItem>View Calls</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-4">
                  <div className="text-center">
                    <p className="text-lg font-bold">{agent.callsToday}</p>
                    <p className="text-xs text-muted-foreground">Today</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold">{agent.avgHandleTime}</p>
                    <p className="text-xs text-muted-foreground">Avg. Time</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold">{agent.satisfaction}%</p>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Satisfaction</span>
                    <span className="font-medium">{agent.satisfaction}%</span>
                  </div>
                  <Progress value={agent.satisfaction} className="mt-2 h-1.5" />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <Badge className={getStatusBadge(agent.status)}>
                    {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
