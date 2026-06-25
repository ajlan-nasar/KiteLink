"use client"
import Link from "next/link"

type Props = {
  name: string
  location: string
  experience: string
  slug: string
}

export default function InstructorCard({ name, location, experience, slug }: Props) {
  return (
    <Link href={`/instructors/${slug}`} style={{ display: "block", textDecoration: "none" }}>
      <div style={{
        background: "#0c0c0e",
        padding: "2rem",
        transition: "background 0.2s",
        cursor: "pointer",
        height: "100%",
      }}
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
          {name.charAt(0)}
        </div>

        <h2 style={{
          fontFamily: "Georgia, serif", fontSize: "1.2rem",
          color: "#f0ede6", fontWeight: 700, margin: "0 0 0.4rem", letterSpacing: "-0.3px"
        }}>
          {name}
        </h2>

        <p style={{ fontSize: "13px", color: "#6b6b75", margin: "0 0 1.5rem", display: "flex", alignItems: "center", gap: 5 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          {location}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{
            fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em",
            padding: "4px 10px", borderRadius: "4px",
            background: "#1a1a20", color: "#c9a84c", border: "1px solid #2a2a32"
          }}>
            {experience}
          </span>
          <span style={{ fontSize: "13px", color: "#3a3a42", letterSpacing: "0.05em" }}>
            Book →
          </span>
        </div>
      </div>
    </Link>
  )
}