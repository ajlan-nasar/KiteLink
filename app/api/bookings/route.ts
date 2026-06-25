import { supabase } from "@/lib/supabase"
import { createSupabaseServer } from "@/lib/supabase-server"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const formData = await req.formData()

  // Get logged in user if any
  const supabaseServer = await createSupabaseServer()
  const { data: { user } } = await supabaseServer.auth.getUser()

  const booking = {
    client_name: formData.get("name") as string,
    client_email: formData.get("email") as string,
    instructor_id: formData.get("instructor_id") as string,
    date: formData.get("date") as string,
    time: formData.get("time") as string,
    location: formData.get("location") as string ?? "",
    client_id: user?.id ?? null,
    status: "upcoming",
  }

  if (!booking.client_name || !booking.client_email || !booking.instructor_id) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const { error } = await supabase.from("bookings").insert([booking])

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}