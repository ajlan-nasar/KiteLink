import { getKiteCenters } from "@/lib/api"
import KiteCenterCard from "@/Components/kitecenter-card"

export default async function Page() {
  const centers = await getKiteCenters()

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh" }}>

      {/* Hero */}
      <div style={{ padding: "5rem 2.5rem 4rem", borderBottom: "1px solid #1f1f24" }}>
        <p style={{
          fontSize: "11px", letterSpacing: "0.35em", color: "#c9a84c",
          textTransform: "uppercase", fontWeight: 600, margin: "0 0 1rem"
        }}>
          Kite centers
        </p>
        <h1 style={{
          fontFamily: "Georgia, serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          color: "#f0ede6", fontWeight: 900, lineHeight: 1,
          letterSpacing: "-2px", margin: "0 0 1.25rem"
        }}>
          Find a<br />
          <span style={{ color: "#c9a84c" }}>Kite Center</span>
        </h1>
        <p style={{ color: "#6b6b75", fontSize: "1rem", maxWidth: "420px", lineHeight: 1.7, margin: 0 }}>
          Browse certified kite centers worldwide. Some offer accommodation and resort packages too.
        </p>
      </div>

      {/* Grid */}
      <div style={{ padding: "3rem 2.5rem", maxWidth: "1200px", margin: "0 auto" }}>
        <p style={{
          fontSize: "11px", color: "#3a3a42",
          letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "2rem"
        }}>
          {centers.length} kite centers available
        </p>

        {centers.length === 0 ? (
          <div style={{ color: "#3a3a42", fontSize: "14px", textAlign: "center", padding: "4rem" }}>
            No kite centers listed yet
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1px", background: "#1a1a20"
          }}>
            {centers.map((c) => (
              <KiteCenterCard key={c.id} center={c} />
            ))}
          </div>
        )}
      </div>

    </main>
  )
}