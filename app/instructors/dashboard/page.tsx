import { createSupabaseServer } from "@/lib/supabase-server"
import { redirect } from "next/navigation"

export default async function Dashboard() {
  const supabase = await createSupabaseServer()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/instructor/login")

  const { data: instructor } = await supabase
    .from("instructors")
    .select("*")
    .eq("user_id", user.id)
    .single()

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh", padding: "4rem 2.5rem" }}>
      <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 0.75rem" }}>
        Instructor portal
      </p>
      <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "2.5rem", fontWeight: 900, margin: "0 0 3rem", letterSpacing: "-1px" }}>
        Welcome, {instructor?.name ?? "Instructor"}
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 1, background: "#1a1a20" }}>
        {[
          { label: "Location", value: instructor?.location || "Not set" },
          { label: "Experience", value: instructor?.experience || "Not set" },
          { label: "Bio", value: instructor?.bio || "Not set" },
        ].map(item => (
          <div key={item.label} style={{ background: "#0c0c0e", padding: "1.5rem" }}>
            <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.5rem" }}>{item.label}</p>
            <p style={{ color: "#f0ede6", fontSize: "14px", margin: 0 }}>{item.value}</p>
          </div>
        ))}
      </div>

      <form action="/api/auth/logout" method="POST" style={{ marginTop: "3rem" }}>
        <button type="submit" style={{ background: "none", border: "1px solid #2a2a32", color: "#6b6b75", padding: "8px 16px", borderRadius: 6, cursor: "pointer", fontSize: "13px" }}>
          Sign out
        </button>
      </form>
    </main>
  )
}