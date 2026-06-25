import { getInstructors } from "@/lib/api"
import InstructorCard from "@/Components/instructor-card"

export default async function Page() {
  const instructors = await getInstructors()

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh" }}>

      {/* Hero */}
      <div style={{ padding: "5rem 2.5rem 4rem", borderBottom: "1px solid #1f1f24" }}>
        <p style={{
          fontSize: "11px", letterSpacing: "0.35em", color: "#c9a84c",
          textTransform: "uppercase", fontWeight: 600, marginBottom: "1rem",
          margin: "0 0 1rem"
        }}>
          Elite instructors
        </p>
        <h1 style={{
          fontFamily: "Georgia, serif",
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          color: "#f0ede6", fontWeight: 900, lineHeight: 1,
          letterSpacing: "-2px", margin: "0 0 1.25rem"
        }}>
          Find Your<br />
          <span style={{ color: "#c9a84c" }}>Perfect Instructor</span>
        </h1>
        <p style={{ color: "#6b6b75", fontSize: "1rem", maxWidth: "420px", lineHeight: 1.7, margin: 0 }}>
          Hand-picked kite surfing professionals. Book directly — no middleman, no schools.
        </p>
      </div>

      {/* Grid */}
      <div style={{ padding: "3rem 2.5rem", maxWidth: "1200px", margin: "0 auto" }}>
        <p style={{
          fontSize: "11px", color: "#3a3a42",
          letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "2rem"
        }}>
          {instructors.length} instructors available
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1px",
          background: "#1a1a20"
        }}>
          {instructors.map((i) => (
            <InstructorCard
              key={i.id}
              name={i.name}
              location={i.location}
              experience={i.experience}
              slug={i.slug}
            />
          ))}
        </div>
      </div>

    </main>
  )
}