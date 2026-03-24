"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  Download,
  Play,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Clock,
  User,
  Calendar,
  MoreVertical,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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

const callLogs = [
  {
    id: "CALL-001",
    caller: "John Smith",
    phone: "+1 (555) 123-4567",
    type: "inbound",
    department: "Sales",
    agent: "Sarah M.",
    duration: "5:23",
    status: "completed",
    satisfaction: 5,
    date: "Today, 2:34 PM",
    recording: true,
  },
  {
    id: "CALL-002",
    caller: "Emily Johnson",
    phone: "+1 (555) 987-6543",
    type: "outbound",
    department: "Support",
    agent: "Mike R.",
    duration: "3:45",
    status: "completed",
    satisfaction: 4,
    date: "Today, 2:26 PM",
    recording: true,
  },
  {
    id: "CALL-003",
    caller: "Robert Williams",
    phone: "+1 (555) 456-7890",
    type: "inbound",
    department: "Technical",
    agent: "-",
    duration: "0:00",
    status: "missed",
    satisfaction: null,
    date: "Today, 2:22 PM",
    recording: false,
  },
  {
    id: "CALL-004",
    caller: "Lisa Anderson",
    phone: "+1 (555) 321-9876",
    type: "inbound",
    department: "Billing",
    agent: "Alex T.",
    duration: "8:12",
    status: "completed",
    satisfaction: 5,
    date: "Today, 2:10 PM",
    recording: true,
  },
  {
    id: "CALL-005",
    caller: "David Brown",
    phone: "+1 (555) 654-3210",
    type: "outbound",
    department: "Sales",
    agent: "Emma L.",
    duration: "2:58",
    status: "completed",
    satisfaction: 4,
    date: "Today, 1:48 PM",
    recording: true,
  },
  {
    id: "CALL-006",
    caller: "Jennifer Davis",
    phone: "+1 (555) 789-0123",
    type: "inbound",
    department: "Support",
    agent: "Sarah M.",
    duration: "6:45",
    status: "transferred",
    satisfaction: 3,
    date: "Today, 1:32 PM",
    recording: true,
  },
  {
    id: "CALL-007",
    caller: "Michael Wilson",
    phone: "+1 (555) 234-5678",
    type: "inbound",
    department: "Technical",
    agent: "Jessica C.",
    duration: "12:30",
    status: "completed",
    satisfaction: 5,
    date: "Today, 1:15 PM",
    recording: true,
  },
  {
    id: "CALL-008",
    caller: "Amanda Martinez",
    phone: "+1 (555) 876-5432",
    type: "outbound",
    department: "Sales",
    agent: "David P.",
    duration: "4:15",
    status: "voicemail",
    satisfaction: null,
    date: "Today, 12:58 PM",
    recording: true,
  },
]

const stats = [
  { label: "Total Calls", value: "1,284", change: "+12.5%" },
  { label: "Inbound", value: "856", change: "+8.2%" },
  { label: "Outbound", value: "428", change: "+18.4%" },
  { label: "Missed", value: "45", change: "-5.3%" },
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

export default function CallsPage() {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "inbound":
        return <PhoneIncoming className="h-4 w-4" />
      case "outbound":
        return <PhoneOutgoing className="h-4 w-4" />
      default:
        return <PhoneMissed className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "inbound":
        return "bg-blue-500/10 text-blue-600"
      case "outbound":
        return "bg-purple-500/10 text-purple-600"
      default:
        return "bg-gray-500/10 text-gray-600"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-600"
      case "missed":
        return "bg-red-500/10 text-red-600"
      case "transferred":
        return "bg-yellow-500/10 text-yellow-600"
      case "voicemail":
        return "bg-orange-500/10 text-orange-600"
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
          <h1 className="text-3xl font-bold">Call Logs</h1>
          <p className="text-muted-foreground">View and manage all call records</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold">{stat.value}</span>
                <Badge
                  variant="secondary"
                  className={
                    stat.change.startsWith("+")
                      ? "bg-green-500/10 text-green-600"
                      : "bg-red-500/10 text-red-600"
                  }
                >
                  {stat.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Filters and Table */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search by caller, phone, or agent..." className="pl-10" />
              </div>
              <div className="flex items-center gap-3">
                <Select defaultValue="all">
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="inbound">Inbound</SelectItem>
                    <SelectItem value="outbound">Outbound</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Depts</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="today">
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="yesterday">Yesterday</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-24">Type</TableHead>
                    <TableHead>Caller</TableHead>
                    <TableHead className="hidden md:table-cell">Department</TableHead>
                    <TableHead className="hidden md:table-cell">Agent</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden lg:table-cell">Date</TableHead>
                    <TableHead className="w-20">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {callLogs.map((call, index) => (
                    <motion.tr
                      key={call.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="group hover:bg-muted/50 transition-colors"
                    >
                      <TableCell>
                        <div className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 ${getTypeColor(call.type)}`}>
                          {getTypeIcon(call.type)}
                          <span className="text-xs font-medium capitalize hidden sm:inline">
                            {call.type}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{call.caller}</p>
                          <p className="text-sm text-muted-foreground">{call.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Badge variant="outline">{call.department}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{call.agent}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                          {call.duration}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusBadge(call.status)}>
                          {call.status.charAt(0).toUpperCase() + call.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-muted-foreground">
                        {call.date}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {call.recording && (
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View Details</DropdownMenuItem>
                              <DropdownMenuItem>Play Recording</DropdownMenuItem>
                              <DropdownMenuItem>Download</DropdownMenuItem>
                              <DropdownMenuItem>Add Note</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination */}
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing 1-8 of 1,284 calls
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
