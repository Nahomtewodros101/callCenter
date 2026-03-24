"use client"

import { motion } from "framer-motion"
import {
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  Headphones,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

const stats = [
  {
    title: "Total Calls Today",
    value: "1,284",
    change: "+12.5%",
    trend: "up",
    icon: Phone,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Avg. Handle Time",
    value: "4:32",
    change: "-8.3%",
    trend: "down",
    icon: Clock,
    color: "bg-green-500/10 text-green-600",
  },
  {
    title: "Active Agents",
    value: "24",
    change: "+2",
    trend: "up",
    icon: Users,
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    title: "Queue Wait Time",
    value: "1:45",
    change: "-15.2%",
    trend: "down",
    icon: Headphones,
    color: "bg-orange-500/10 text-orange-600",
  },
]

const recentCalls = [
  {
    id: 1,
    caller: "John Smith",
    phone: "+1 (555) 123-4567",
    type: "inbound",
    duration: "5:23",
    status: "completed",
    agent: "Sarah M.",
    time: "2 min ago",
  },
  {
    id: 2,
    caller: "Emily Johnson",
    phone: "+1 (555) 987-6543",
    type: "outbound",
    duration: "3:45",
    status: "completed",
    agent: "Mike R.",
    time: "8 min ago",
  },
  {
    id: 3,
    caller: "Robert Williams",
    phone: "+1 (555) 456-7890",
    type: "inbound",
    duration: "0:00",
    status: "missed",
    agent: "-",
    time: "12 min ago",
  },
  {
    id: 4,
    caller: "Lisa Anderson",
    phone: "+1 (555) 321-9876",
    type: "inbound",
    duration: "8:12",
    status: "completed",
    agent: "Alex T.",
    time: "15 min ago",
  },
  {
    id: 5,
    caller: "David Brown",
    phone: "+1 (555) 654-3210",
    type: "outbound",
    duration: "2:58",
    status: "completed",
    agent: "Emma L.",
    time: "22 min ago",
  },
]

const topAgents = [
  {
    name: "Sarah Mitchell",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face",
    calls: 48,
    satisfaction: 98,
    avgTime: "4:12",
  },
  {
    name: "Mike Rodriguez",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    calls: 45,
    satisfaction: 96,
    avgTime: "3:58",
  },
  {
    name: "Emma Liu",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    calls: 42,
    satisfaction: 97,
    avgTime: "4:45",
  },
  {
    name: "Alex Thompson",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
    calls: 39,
    satisfaction: 94,
    avgTime: "5:02",
  },
]

const queueData = [
  { department: "Sales", waiting: 3, avgWait: "1:23", agents: 8 },
  { department: "Support", waiting: 7, avgWait: "2:45", agents: 12 },
  { department: "Billing", waiting: 2, avgWait: "0:58", agents: 4 },
  { department: "Technical", waiting: 5, avgWait: "3:12", agents: 6 },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

export default function AdminDashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening with your call center today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`rounded-lg p-2.5 ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <Badge
                    variant={stat.trend === "up" ? "default" : "secondary"}
                    className={`flex items-center gap-1 ${
                      stat.trend === "up"
                        ? "bg-green-500/10 text-green-600 hover:bg-green-500/20"
                        : "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {stat.change}
                  </Badge>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Calls */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Calls</CardTitle>
                  <CardDescription>Latest call activity across all channels</CardDescription>
                </div>
                <Badge variant="outline" className="font-normal">
                  Live
                  <span className="ml-2 h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentCalls.map((call, index) => (
                  <motion.div
                    key={call.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`rounded-full p-2 ${
                          call.type === "inbound"
                            ? "bg-blue-500/10 text-blue-600"
                            : "bg-purple-500/10 text-purple-600"
                        }`}
                      >
                        {call.type === "inbound" ? (
                          <PhoneIncoming className="h-4 w-4" />
                        ) : (
                          <PhoneOutgoing className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{call.caller}</p>
                        <p className="text-sm text-muted-foreground">{call.phone}</p>
                      </div>
                    </div>
                    <div className="hidden items-center gap-6 md:flex">
                      <div className="text-right">
                        <p className="text-sm font-medium">{call.duration}</p>
                        <p className="text-xs text-muted-foreground">Duration</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{call.agent}</p>
                        <p className="text-xs text-muted-foreground">Agent</p>
                      </div>
                      <Badge
                        variant={call.status === "completed" ? "default" : "destructive"}
                        className={
                          call.status === "completed"
                            ? "bg-green-500/10 text-green-600"
                            : "bg-red-500/10 text-red-600"
                        }
                      >
                        {call.status}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{call.time}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Agents */}
        <motion.div variants={itemVariants}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Top Agents</CardTitle>
              <CardDescription>Best performers today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {topAgents.map((agent, index) => (
                  <motion.div
                    key={agent.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="relative">
                      <Avatar>
                        <AvatarImage src={agent.avatar} alt={agent.name} />
                        <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{agent.name}</p>
                      <div className="mt-1 flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{agent.calls} calls</span>
                        <span>Avg: {agent.avgTime}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <Progress value={agent.satisfaction} className="h-1.5" />
                        <span className="text-xs font-medium text-green-600">
                          {agent.satisfaction}%
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Queue Status */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Queue Status</CardTitle>
                <CardDescription>Real-time queue monitoring by department</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {queueData.map((queue, index) => (
                <motion.div
                  key={queue.department}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-lg border border-border p-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{queue.department}</h4>
                    <Badge
                      variant="outline"
                      className={
                        queue.waiting > 5
                          ? "border-orange-500/50 bg-orange-500/10 text-orange-600"
                          : "border-green-500/50 bg-green-500/10 text-green-600"
                      }
                    >
                      {queue.waiting} waiting
                    </Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-2xl font-bold">{queue.avgWait}</p>
                      <p className="text-xs text-muted-foreground">Avg. wait</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{queue.agents}</p>
                      <p className="text-xs text-muted-foreground">Agents</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Progress
                      value={(queue.waiting / 10) * 100}
                      className={`h-1.5 ${queue.waiting > 5 ? "[&>div]:bg-orange-500" : ""}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
