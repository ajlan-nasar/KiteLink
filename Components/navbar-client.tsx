"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

type Props = {
  user: { name: string; role: string } | null
  dashboardUrl: string
}

export default function NavbarClient({ user, dashboardUrl }: Props) {
  const router = useRouter()

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.refresh()
    router.push("/auth")
  }

  return (
    <nav style={{
      background: "#0c0c0e",
      borderBottom: "1px solid #1f1f24",
      padding: "0 2.5rem",
      height: 60,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <span style={{
          fontFamily: "Georgia, serif",
          color: "#f0ede6",
          fontSize: "1.2rem",
          fontWeight: 900,
          letterSpacing: "-0.5px"
        }}>
          Kite<span style={{ color: "#c9a84c" }}>Link</span>
        </span>
      </Link>

      {/* Nav links */}
      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <Link href="/instructors" style={{ color: "#6b6b75", fontSize: "13px", textDecoration: "none", fontWeight: 500 }}>
          Instructors
        </Link>
        <Link href="/kitecenter" style={{ color: "#6b6b75", fontSize: "13px", textDecoration: "none", fontWeight: 500 }}>
          Kite Centers
        </Link>

        {user ? (
          <>

            {/* Logged in state */}
            {/* <Link href={dashboardUrl} style={{ color: "#6b6b75", fontSize: "13px", textDecoration: "none", fontWeight: 500 }}>
              Dashboard
            // </Link> */}  {/* Replaced by user name + avatar for better UX but keeping the dashboardUrl prop for easy linking in the avatar/name component */}
            
            
            <Link href={dashboardUrl} style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
  <div style={{
    width: 30, height: 30, borderRadius: "50%",
    background: "#1a1a20", border: "1px solid #2a2a32",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "12px", fontWeight: 700, color: "#c9a84c",
    fontFamily: "Georgia, serif"
  }}>
    {user.name.charAt(0).toUpperCase()}
  </div>
  <span style={{ color: "#f0ede6", fontSize: "13px", fontWeight: 500 }}>
    {user.name.split(" ")[0]}
  </span>
</Link>
            <button
              onClick={handleSignOut}
              style={{
                background: "transparent", border: "1px solid #2a2a32",
                color: "#6b6b75", fontSize: "13px", padding: "6px 14px",
                borderRadius: 6, cursor: "pointer", fontWeight: 500
              }}
            >
              Sign out
            </button>
          </>
        ) : (
          // Logged out state
          <Link href="/auth" style={{
            background: "#c9a84c", color: "#0c0c0e",
            fontSize: "13px", fontWeight: 700,
            padding: "7px 16px", borderRadius: 6,
            textDecoration: "none"
          }}>
            Sign in
          </Link>
        )}
      </div>
    </nav>
  )
}