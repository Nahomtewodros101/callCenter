import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getSession()
    if (!session || !["admin", "agent"].includes(session.role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    
    // Get call stats
    const totalCalls = await db.collection("calls").countDocuments()
    const completedCalls = await db.collection("calls").countDocuments({ status: "completed" })
    const missedCalls = await db.collection("calls").countDocuments({ status: "missed" })
    
    // Get agent stats
    const totalAgents = await db.collection("agents").countDocuments()
    const onlineAgents = await db.collection("agents").countDocuments({ status: "online" })
    
    // Get average call duration
    const callDurationStats = await db.collection("calls").aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, avgDuration: { $avg: "$duration" } } }
    ]).toArray()
    
    // Get satisfaction rating
    const satisfactionStats = await db.collection("calls").aggregate([
      { $match: { satisfactionRating: { $exists: true } } },
      { $group: { _id: null, avgRating: { $avg: "$satisfactionRating" } } }
    ]).toArray()

    // Get calls by department
    const callsByDepartment = await db.collection("calls").aggregate([
      { $group: { _id: "$department", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]).toArray()

    // Get calls by hour (last 24 hours)
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
    const callsByHour = await db.collection("calls").aggregate([
      { $match: { createdAt: { $gte: twentyFourHoursAgo } } },
      {
        $group: {
          _id: { $hour: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]).toArray()

    // Get recent contacts
    const recentContacts = await db.collection("contacts")
      .find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray()

    return NextResponse.json({
      stats: {
        totalCalls,
        completedCalls,
        missedCalls,
        totalAgents,
        onlineAgents,
        avgCallDuration: callDurationStats[0]?.avgDuration || 0,
        avgSatisfaction: satisfactionStats[0]?.avgRating || 0,
        resolutionRate: totalCalls > 0 ? (completedCalls / totalCalls) * 100 : 0,
      },
      callsByDepartment: callsByDepartment.map(d => ({
        department: d._id || "Unknown",
        count: d.count,
      })),
      callsByHour: callsByHour.map(h => ({
        hour: h._id,
        count: h.count,
      })),
      recentContacts,
    })
  } catch (error) {
    console.error("Get analytics error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
