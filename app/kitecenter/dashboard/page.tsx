import { createSupabaseServer } from "@/lib/supabase-server"
import { redirect } from "next/navigation"
import KiteCenterDashboardClient from "@/Components/kitecenter-dashboard-client"

export default async function KiteCenterDashboard() {
  const supabase = await createSupabaseServer()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/auth")

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single()

  if (!profile || profile.role !== "kitecenter") redirect("/auth")

  const { data: center, error } = await supabase
    .from("kite_centers")
    .select("*")
    .eq("user_id", user.id)
    .single()

  if (error || !center) {
    return (
      <main style={{ background: "#0c0c0e", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem" }}>
        <p style={{ color: "#e05c5c", fontFamily: "Georgia, serif", fontSize: "1.2rem" }}>
          Could not load kite center profile.
        </p>
        <p style={{ color: "#6b6b75", fontSize: "13px" }}>
          {error?.message ?? "No kite center found for this account"}
        </p>
        <a href="/auth" style={{ color: "#c9a84c", fontSize: "13px" }}>← Back to sign in</a>
      </main>
    )
  }

  return <KiteCenterDashboardClient center={center} />
}