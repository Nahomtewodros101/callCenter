import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { JobPosting } from "@/lib/models"
import { getSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const department = searchParams.get("department")
    const type = searchParams.get("type")

    const db = await getDatabase()
    const query: Record<string, unknown> = { active: true }
    
    if (department) query.department = department
    if (type) query.type = type

    const jobs = await db
      .collection<JobPosting>("jobs")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json({ jobs })
  } catch (error) {
    console.error("Get jobs error:", error)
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

    const data = await request.json()
    
    const db = await getDatabase()
    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    const job: JobPosting = {
      ...data,
      slug,
      active: data.active !== false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection<JobPosting>("jobs").insertOne(job)

    return NextResponse.json({ id: result.insertedId, slug })
  } catch (error) {
    console.error("Create job error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
