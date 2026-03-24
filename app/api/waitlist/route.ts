import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { WaitlistEntry } from "@/lib/models"

export async function POST(request: Request) {
  try {
    const { email, name, company, plan } = await request.json()

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      )
    }

    const db = await getDatabase()
    const existing = await db.collection<WaitlistEntry>("waitlist").findOne({ email })
    
    if (existing) {
      return NextResponse.json({ success: true, message: "Already registered" })
    }

    const entry: WaitlistEntry = {
      email,
      name,
      company,
      plan: plan || "starter",
      createdAt: new Date(),
    }

    await db.collection<WaitlistEntry>("waitlist").insertOne(entry)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Waitlist error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
