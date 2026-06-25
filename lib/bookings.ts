import { supabase } from "./supabase"

export async function createBooking(data: {
  client_name: string
  client_email?: string
  instructor_id: string
  location: string
  date: string
  time: string
}) {
  const { data: booking, error } = await supabase
    .from("bookings")
    .insert([
      {
        ...data,
        status: "pending",
      },
    ])
    .select()

  if (error) throw error

  return booking
}