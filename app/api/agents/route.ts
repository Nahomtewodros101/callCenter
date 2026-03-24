import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { Agent, User } from "@/lib/models"
import { getSession } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getSession()
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    
    const agents = await db
      .collection<Agent>("agents")
      .aggregate([
        {
          $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "user",
          },
        },
        { $unwind: "$user" },
        {
          $project: {
            _id: 1,
            status: 1,
            department: 1,
            skills: 1,
            rating: 1,
            callsHandled: 1,
            avgCallDuration: 1,
            createdAt: 1,
            "user.name": 1,
            "user.email": 1,
            "user.avatar": 1,
          },
        },
      ])
      .toArray()

    return NextResponse.json({ agents })
  } catch (error) {
    console.error("Get agents error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession()
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { userId, department, skills } = await request.json()

    const db = await getDatabase()
    
    // Verify user exists and update role
    const user = await db.collection<User>("users").findOneAndUpdate(
      { _id: userId },
      { $set: { role: "agent", updatedAt: new Date() } }
    )

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const agent: Agent = {
      userId,
      status: "offline",
      department,
      skills: skills || [],
      rating: 0,
      callsHandled: 0,
      avgCallDuration: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection<Agent>("agents").insertOne(agent)

    return NextResponse.json({ id: result.insertedId })
  } catch (error) {
    console.error("Create agent error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
