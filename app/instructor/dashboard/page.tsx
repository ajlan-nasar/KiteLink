import { createSupabaseServer } from "@/lib/supabase-server"
import { redirect } from "next/navigation"
import ClientDashboardClient from "@/Components/client-dashboard-client"

export default async function ClientDashboard() {
  const supabase = await createSupabaseServer()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/auth")

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  if (!profile || profile.role !== "client") redirect("/auth")

  const { data: bookings } = await supabase
    .from("bookings")
    .select("*, instructors(name, slug, photo_url, location)")
    .eq("client_id", user.id)
    .order("date", { ascending: true })

  return (
    <ClientDashboardClient
      profile={profile}
      bookings={bookings ?? []}
    />
  )
}