import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const data = await req.json();
    await connectDB();
    await Contact.create(data);
    return NextResponse.json({ message: "Saved Successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Error" });
  }
}