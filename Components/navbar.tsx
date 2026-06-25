// Components/navbar.tsx
import { createSupabaseServer } from "@/lib/supabase-server"
import NavbarClient from "@/Components/navbar-client"

export default async function Navbar() {
  const supabase = await createSupabaseServer()
  const { data: { user } } = await supabase.auth.getUser()

  let profile = null
  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("role, name")
      .eq("id", user.id)
      .single()
    profile = data
  }

  const dashboardLinks: Record<string, string> = {
    instructor: "/instructor/dashboard",
    client: "/client/dashboard",
    kitecenter: "/kitecenter/dashboard",
  }

  return (
    <NavbarClient
      user={user ? { name: profile?.name ?? "", role: profile?.role ?? "" } : null}
      dashboardUrl={profile?.role ? dashboardLinks[profile.role] : "/auth"}
    />
  )
}