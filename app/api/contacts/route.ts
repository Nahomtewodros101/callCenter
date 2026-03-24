import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { Contact } from "@/lib/models"
import { getSession } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getSession()
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const contacts = await db
      .collection<Contact>("contacts")
      .find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray()

    return NextResponse.json({ contacts })
  } catch (error) {
    console.error("Get contacts error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const { name, email, phone, company, message, source } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      )
    }

    const db = await getDatabase()
    const contact: Contact = {
      name,
      email,
      phone,
      company,
      message,
      source: source || "contact-form",
      status: "new",
      createdAt: new Date(),
    }

    await db.collection<Contact>("contacts").insertOne(contact)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Create contact error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
