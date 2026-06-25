"use client"

type Center = {
  id: string
  name: string
  location: string
  has_accommodation: boolean
  languages?: string
  instructor_count?: number
  slug?: string    
  type?: string    // ← add this too while we're at it
}

type Props = {
  center: Center
}

export default function KiteCenterCard({ center }: Props) {
  return (
    <a href={`/kitecenter/${center.slug ?? center.id}`} style={{ display: "block", textDecoration: "none" }}>
      <div
        style={{ background: "#0c0c0e", padding: "2rem", cursor: "pointer", height: "100%", transition: "background 0.2s" }}
        onMouseEnter={e => (e.currentTarget.style.background = "#111116")}
        onMouseLeave={e => (e.currentTarget.style.background = "#0c0c0e")}
      >
        {/* Avatar */}
        <div style={{
          width: 52, height: 52, borderRadius: "50%",
          background: "#1a1a20", border: "1px solid #2a2a32",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.1rem", fontWeight: 700, color: "#c9a84c",
          marginBottom: "1.5rem", fontFamily: "Georgia, serif"
        }}>
          {center.name.charAt(0)}
        </div>

        <h2 style={{
          fontFamily: "Georgia, serif", fontSize: "1.2rem",
          color: "#f0ede6", fontWeight: 700, margin: "0 0 0.4rem", letterSpacing: "-0.3px"
        }}>
          {center.name}
        </h2>

        {/* Location */}
        <p style={{ fontSize: "13px", color: "#6b6b75", margin: "0 0 1rem", display: "flex", alignItems: "center", gap: 5 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          {center.location}
        </p>

        {/* Badges */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {center.has_accommodation && (
            <span style={{
              fontSize: "11px", fontWeight: 600, padding: "3px 10px",
              borderRadius: 4, background: "#1a2a1a", color: "#4ade80", border: "1px solid #2a3a2a"
            }}>
              🏨 Accommodation
            </span>
          )}
          {center.instructor_count && (
            <span style={{
              fontSize: "11px", fontWeight: 600, padding: "3px 10px",
              borderRadius: 4, background: "#1a1a20", color: "#c9a84c", border: "1px solid #2a2a32"
            }}>
              {center.instructor_count} instructors
            </span>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <span style={{ fontSize: "13px", color: "#3a3a42" }}>View center →</span>
        </div>
      </div>
    </a>
  )
}