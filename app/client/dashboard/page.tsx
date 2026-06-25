import { createSupabaseServer } from "@/lib/supabase-server"
import { redirect } from "next/navigation"

export default async function ClientDashboard() {
  const supabase = await createSupabaseServer()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/auth")

    const { data: bookings, error: bookingsError } = await supabase
  .from("bookings")
  .select("*, instructors(name, slug, photo_url, location)")
  .eq("client_id", user.id)
  .order("date", { ascending: true })

console.log("BOOKINGS:", bookings)
console.log("BOOKINGS ERROR:", bookingsError)
console.log("USER ID:", user.id)

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  if (profile?.role !== "client") redirect("/auth")

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh", padding: "4rem 2.5rem" }}>
      <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 0.75rem" }}>
        Client portal
      </p>
      <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "2.5rem", fontWeight: 900, margin: "0 0 0.5rem", letterSpacing: "-1px" }}>
        Welcome, {profile?.name}
      </h1>
      <p style={{ color: "#6b6b75", marginBottom: "3rem" }}>Your bookings and reviews will appear here.</p>

      <div style={{ background: "#111116", border: "1px solid #1f1f24", borderRadius: 8, padding: "2rem", color: "#3a3a42", fontSize: "14px" }}>
        No bookings yet — <a href="/instructors" style={{ color: "#c9a84c" }}>browse instructors</a>
      </div>
    </main>
  )
}