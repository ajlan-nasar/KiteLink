"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

type Booking = {
  id: string
  date: string
  time: string
  location: string
  status: string
  instructors: {
    name: string
    slug: string
    photo_url: string | null
    location: string
  } | null
}

type Profile = {
  name: string
  email: string
  role: string
}

type Props = {
  profile: Profile
  bookings: Booking[]
}

export default function ClientDashboardClient({ profile, bookings }: Props) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"bookings" | "saved" | "messages" | "settings">("bookings")

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/auth")
  }

  const upcoming = bookings.filter(b => b.status === "upcoming")
  const past = bookings.filter(b => b.status !== "upcoming")

  const tabs: { id: typeof activeTab; label: string }[] = [
    { id: "bookings", label: "Bookings" },
    { id: "saved", label: "Saved" },
    { id: "messages", label: "Messages" },
    { id: "settings", label: "Settings" },
  ]

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh", padding: "4rem 2.5rem" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "2.5rem" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 0.5rem", fontWeight: 600 }}>
              Client portal
            </p>
            <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "2.2rem", fontWeight: 900, margin: "0 0 0.3rem", letterSpacing: "-1px" }}>
              {profile.name}
            </h1>
            <p style={{ color: "#6b6b75", fontSize: "13px", margin: 0 }}>{profile.email}</p>
          </div>
          <button onClick={handleSignOut} style={outlineBtn}>Sign out</button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #1f1f24", marginBottom: "2.5rem" }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "0.75rem 1.25rem", fontSize: "13px", fontWeight: 600,
                color: activeTab === tab.id ? "#c9a84c" : "#6b6b75",
                borderBottom: `2px solid ${activeTab === tab.id ? "#c9a84c" : "transparent"}`,
                marginBottom: -1, transition: "all 0.15s"
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Bookings tab */}
        {activeTab === "bookings" && (
          <div>
            {bookings.length === 0 ? (
              <div style={{ background: "#111116", border: "1px solid #1f1f24", borderRadius: 8, padding: "3rem", textAlign: "center" }}>
                <p style={{ color: "#3a3a42", fontSize: "14px", margin: "0 0 1rem" }}>No bookings yet</p>
                <a href="/instructors" style={{
                  background: "#c9a84c", color: "#0c0c0e", fontSize: "13px",
                  fontWeight: 700, padding: "8px 20px", borderRadius: 6, textDecoration: "none"
                }}>
                  Browse instructors →
                </a>
              </div>
            ) : (
              <div>
                {upcoming.length > 0 && (
                  <div style={{ marginBottom: "2.5rem" }}>
                    <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 1rem" }}>
                      Upcoming ({upcoming.length})
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#1a1a20" }}>
                      {upcoming.map(b => (
                        <BookingRow key={b.id} booking={b} />
                      ))}
                    </div>
                  </div>
                )}

                {past.length > 0 && (
                  <div>
                    <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 1rem" }}>
                      Past ({past.length})
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#1a1a20" }}>
                      {past.map(b => (
                        <BookingRow key={b.id} booking={b} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Saved tab */}
        {activeTab === "saved" && (
          <div style={{ background: "#111116", border: "1px solid #1f1f24", borderRadius: 8, padding: "3rem", textAlign: "center" }}>
            <p style={{ color: "#3a3a42", fontSize: "14px", margin: "0 0 0.5rem" }}>Saved instructors coming soon</p>
            <p style={{ color: "#2a2a32", fontSize: "12px", margin: 0 }}>You'll be able to bookmark instructors for later</p>
          </div>
        )}

        {/* Messages tab */}
        {activeTab === "messages" && (
          <div style={{ background: "#111116", border: "1px solid #1f1f24", borderRadius: 8, padding: "3rem", textAlign: "center" }}>
            <p style={{ color: "#3a3a42", fontSize: "14px", margin: "0 0 0.5rem" }}>Messaging coming soon</p>
            <p style={{ color: "#2a2a32", fontSize: "12px", margin: 0 }}>Chat with instructors after booking</p>
          </div>
        )}

        {/* Settings tab */}
        {activeTab === "settings" && (
          <div style={{ background: "#0c0c0e", border: "1px solid #1f1f24", borderRadius: 8, overflow: "hidden" }}>
            {[
              { label: "Full Name", value: profile.name },
              { label: "Email", value: profile.email },
              { label: "Role", value: "Client" },
            ].map(item => (
              <div key={item.label} style={{ padding: "1.25rem", borderBottom: "1px solid #1f1f24", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: 0 }}>{item.label}</p>
                <p style={{ color: "#f0ede6", fontSize: "14px", margin: 0 }}>{item.value}</p>
              </div>
            ))}
            <div style={{ padding: "1.25rem" }}>
              <p style={{ color: "#3a3a42", fontSize: "12px", margin: 0 }}>Profile editing coming soon</p>
            </div>
          </div>
        )}

      </div>
    </main>
  )
}

function BookingRow({ booking }: { booking: Booking }) {
  const instructor = booking.instructors

  return (
    <div style={{ background: "#0c0c0e", padding: "1.25rem", display: "flex", alignItems: "center", gap: "1.25rem" }}>

      {/* Instructor avatar */}
      <div style={{
        width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
        background: instructor?.photo_url
          ? `url(${instructor.photo_url}) center/cover`
          : "#1a1a20",
        border: "1px solid #2a2a32",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "1rem", fontWeight: 700, color: "#c9a84c",
        fontFamily: "Georgia, serif"
      }}>
        {!instructor?.photo_url && (instructor?.name.charAt(0) ?? "?")}
      </div>

      {/* Details */}
      <div style={{ flex: 1 }}>
        <p style={{ color: "#f0ede6", fontSize: "14px", fontWeight: 600, margin: "0 0 2px" }}>
          {instructor?.name ?? "Unknown instructor"}
        </p>
        <p style={{ color: "#6b6b75", fontSize: "12px", margin: 0 }}>
          {booking.date} at {booking.time}
          {booking.location && ` · ${booking.location}`}
        </p>
      </div>

      {/* Status badge */}
      <span style={{
        fontSize: "11px", fontWeight: 600, padding: "3px 10px", borderRadius: 4,
        background: booking.status === "upcoming" ? "#1a2a1a" : "#1a1a20",
        color: booking.status === "upcoming" ? "#4ade80" : "#6b6b75",
        border: `1px solid ${booking.status === "upcoming" ? "#2a3a2a" : "#2a2a32"}`
      }}>
        {booking.status}
      </span>

      {/* View instructor link */}
      {instructor?.slug && (
        <a href={`/instructors/${instructor.slug}`} style={{ color: "#3a3a42", fontSize: "12px", textDecoration: "none" }}>
          View →
        </a>
      )}
    </div>
  )
}

const outlineBtn: React.CSSProperties = {
  background: "none", border: "1px solid #2a2a32", color: "#6b6b75",
  padding: "8px 16px", borderRadius: 6, cursor: "pointer", fontSize: "13px",
}