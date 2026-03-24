import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { Call } from "@/lib/models"
import { getSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session || !["admin", "agent"].includes(session.role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "20")
    const status = searchParams.get("status")
    const department = searchParams.get("department")

    const db = await getDatabase()
    const query: Record<string, unknown> = {}
    
    if (status) query.status = status
    if (department) query.department = department

    const calls = await db
      .collection<Call>("calls")
      .find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray()

    const total = await db.collection<Call>("calls").countDocuments(query)

    return NextResponse.json({
      calls,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Get calls error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession()
    if (!session || !["admin", "agent"].includes(session.role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const data = await request.json()
    
    const db = await getDatabase()
    const call: Call = {
      ...data,
      status: data.status || "queued",
      tags: data.tags || [],
      createdAt: new Date(),
    }

    const result = await db.collection<Call>("calls").insertOne(call)

    return NextResponse.json({ id: result.insertedId })
  } catch (error) {
    console.error("Create call error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
