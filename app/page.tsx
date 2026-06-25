export default function Home() {
  return (
    <main style={{
      background: "#0c0c0e", minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "2.5rem"
    }}>
      <p style={{ fontSize: "11px", letterSpacing: "0.35em", color: "#c9a84c", textTransform: "uppercase", fontWeight: 600, margin: "0 0 1rem" }}>
        The kite surfing platform
      </p>

      <h1 style={{
        fontFamily: "Georgia, serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
        color: "#f0ede6", fontWeight: 900, lineHeight: 1,
        letterSpacing: "-2px", margin: "0 0 1.25rem"
      }}>
        Find the Best<br />
        <span style={{ color: "#c9a84c" }}>Kitesurf Instructors</span>
      </h1>

      <p style={{ color: "#6b6b75", fontSize: "1rem", maxWidth: "420px", lineHeight: 1.7, margin: "0 0 2.5rem" }}>
        KiteLink helps you discover certified instructors and kite centers around the world — book directly, no middleman.
      </p>

      <div style={{ display: "flex", gap: 12 }}>
        <a href="/instructors" style={{
          background: "#c9a84c", color: "#0c0c0e",
          padding: "11px 24px", borderRadius: 6,
          fontWeight: 700, fontSize: "14px", textDecoration: "none"
        }}>
          Find Instructors
        </a>
        <a href="/kitecenter" style={{
          background: "transparent", color: "#f0ede6",
          padding: "11px 24px", borderRadius: 6,
          border: "1px solid #2a2a32", fontSize: "14px", textDecoration: "none"
        }}>
          Explore Kite Centers
        </a>
      </div>
    </main>
  )
}