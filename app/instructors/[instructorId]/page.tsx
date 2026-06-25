import { createSupabaseServer } from "@/lib/supabase-server"
import { supabase } from "@/lib/supabase"
import BookingForm from "@/Components/booking-form"


// type Props = {
//   params: Promise<{ instructorId: string }>
// }

// export default async function InstructorProfile({ params }: Props) {
//   const { instructorId: rawId } = await params

//   const instructorId = decodeURIComponent(rawId).trim().toLowerCase()

//   const { data: instructor, error } = await supabase
//     .from("instructors")
//     .select("*")
//     .eq("slug", instructorId)
//     .single()

//   if (error || !instructor) {
//     return (
//       <main style={{ background: "#0c0c0e", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
//         <p style={{ color: "#6b6b75", fontFamily: "Georgia, serif", fontSize: "1.5rem" }}>Instructor not found</p>
//       </main>
//     )
//   }


type Props = {
  params: Promise<{ instructorId: string }>
}

 export default async function InstructorProfile({ params }: Props) {
  const { instructorId: rawId } = await params
  const instructorId = decodeURIComponent(rawId).trim().toLowerCase()

  const { data: instructor, error } = await supabase
    .from("instructors")
    .select("*")
    .eq("slug", instructorId)
    .single()

  if (error || !instructor) {
    return (
      <main style={{ background: "#0c0c0e", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "#6b6b75", fontFamily: "Georgia, serif", fontSize: "1.5rem" }}>Instructor not found</p>
      </main>
    )
  }

  // Fetch logged in client profile if any
  const supabaseServer = await createSupabaseServer()
  const { data: { user } } = await supabaseServer.auth.getUser()

  let clientProfile = null
  if (user) {
    const { data } = await supabaseServer
      .from("profiles")
      .select("name, email")
      .eq("id", user.id)
      .single()
    clientProfile = data
  }

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh" }}>

      {/* Cover */}
      <div style={{
        height: 260,
        background: instructor.cover_url
          ? `url(${instructor.cover_url}) center/cover no-repeat`
          : "linear-gradient(160deg, #0a4f6e 0%, #1a1a20 100%)",
        position: "relative",
        borderBottom: "1px solid #1f1f24"
      }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
        <div style={{
          position: "absolute", bottom: -36, left: "2.5rem",
          width: 72, height: 72, borderRadius: "50%",
          background: instructor.photo_url
            ? `url(${instructor.photo_url}) center/cover`
            : "#1a1a20",
          border: "3px solid #0c0c0e",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.8rem", fontWeight: 700, color: "#c9a84c",
          fontFamily: "Georgia, serif",
        }}>
          {!instructor.photo_url && instructor.name.charAt(0)}
        </div>
      </div>

      <div style={{ padding: "4rem 2.5rem", maxWidth: 720, margin: "0 auto" }}>

        {/* Name + location */}
        <div style={{ marginBottom: "1.5rem" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 0.5rem", fontWeight: 600 }}>
            Instructor
          </p>
          <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "2.5rem", fontWeight: 900, margin: "0 0 0.4rem", letterSpacing: "-1px" }}>
            {instructor.name}
          </h1>
          <p style={{ color: "#6b6b75", fontSize: "14px", margin: 0, display: "flex", alignItems: "center", gap: 5 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {instructor.location}
          </p>
        </div>

        {/* Badges */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "2rem" }}>
          {instructor.experience && (
            <span style={{ fontSize: "11px", fontWeight: 600, padding: "4px 12px", borderRadius: 4, background: "#1a1a20", color: "#c9a84c", border: "1px solid #2a2a32" }}>
              {instructor.experience} experience
            </span>
          )}
          {instructor.iko_cert_number && (
            <span style={{ fontSize: "11px", fontWeight: 600, padding: "4px 12px", borderRadius: 4, background: "#1a1a20", color: "#c9a84c", border: "1px solid #2a2a32" }}>
              ✓ IKO Certified
            </span>
          )}
          {instructor.languages && (
            <span style={{ fontSize: "11px", fontWeight: 600, padding: "4px 12px", borderRadius: 4, background: "#1a1a20", color: "#6b6b75", border: "1px solid #2a2a32" }}>
              🌍 {instructor.languages}
            </span>
          )}
          {instructor.specialties && (
            <span style={{ fontSize: "11px", fontWeight: 600, padding: "4px 12px", borderRadius: 4, background: "#1a1a20", color: "#6b6b75", border: "1px solid #2a2a32" }}>
              ⚡ {instructor.specialties}
            </span>
          )}
        </div>

        {/* Bio */}
        {instructor.bio && (
          <div style={{ marginBottom: "2rem", borderLeft: "2px solid #2a2a32", paddingLeft: "1.25rem" }}>
            <p style={{ color: "#a0a0aa", fontSize: "15px", lineHeight: 1.8, margin: 0 }}>
              {instructor.bio}
            </p>
          </div>
        )}

        {/* Pricing */}
        {instructor.pricing && (
          <div style={{ background: "#111116", border: "1px solid #1f1f24", borderRadius: 8, padding: "1.25rem", marginBottom: "2rem" }}>
            <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.4rem" }}>Pricing</p>
            <p style={{ color: "#f0ede6", fontSize: "14px", margin: 0 }}>{instructor.pricing}</p>
          </div>
        )}

        {/* Contact — hidden behind booking */}
        <div style={{ background: "#111116", border: "1px solid #1f1f24", borderRadius: 8, padding: "1.5rem", marginBottom: "2.5rem" }}>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.75rem" }}>
            Contact
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              flex: 1, background: "#0c0c0e", border: "1px solid #2a2a32",
              borderRadius: 6, padding: "10px 14px",
              color: "#3a3a42", fontSize: "13px", filter: "blur(4px)",
              userSelect: "none"
            }}>
              +94 77 *** ****
            </div>
            <p style={{ color: "#6b6b75", fontSize: "12px", margin: 0 }}>
              Book to unlock contact
            </p>
          </div>
        </div>

        {/* Booking form */}
        <div style={{ borderTop: "1px solid #1f1f24", paddingTop: "2rem" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 1.5rem", fontWeight: 600 }}>
            Book a session
          </p>
          <BookingForm
            instructorId={instructor.id}
            clientName={clientProfile?.name ?? ""}
            clientEmail={clientProfile?.email ?? ""}
          />
        </div>

        <a href="/instructors" style={{ color: "#6b6b75", fontSize: "13px", textDecoration: "none", display: "block", marginTop: "2rem" }}>
          ← Back to instructors
        </a>
      </div>
    </main>
  )
}
