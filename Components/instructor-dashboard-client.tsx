"use client"

import { useState } from "react"
import { supabaseBrowser } from "@/lib/supabase-browser"
import { useRouter } from "next/navigation"

type Instructor = {
  id: string
  name: string
  bio: string | null
  location: string
  experience: string
  iko_cert_number: string | null
  slug: string
  photo_url: string | null
  cover_url: string | null
  languages: string | null
  specialties: string | null
  pricing: string | null
  whatsapp: string | null
  instagram: string | null
  website: string | null
  contact_number: string | null
}

type Booking = {
  id: string
  client_name: string
  client_email: string
  date: string
  time: string
  location: string
}

type Props = {
  instructor: Instructor
  bookings: Booking[]
}

export default function InstructorDashboardClient({ instructor, bookings }: Props) {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState({
    name: instructor.name ?? "",
    bio: instructor.bio ?? "",
    location: instructor.location ?? "",
    experience: instructor.experience ?? "",
    iko_cert_number: instructor.iko_cert_number ?? "",
    photo_url: instructor.photo_url ?? "",
    cover_url: instructor.cover_url ?? "",
    languages: instructor.languages ?? "",
    specialties: instructor.specialties ?? "",
    pricing: instructor.pricing ?? "",
    whatsapp: instructor.whatsapp ?? "",
    instagram: instructor.instagram ?? "",
    website: instructor.website ?? "",
    contact_number: instructor.contact_number ?? "",
  })

  function set(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSave() {
    setSaving(true)
    setError("")
    setSuccess(false)

    const { error: updateError } = await supabaseBrowser
      .from("instructors")
      .update({
        name: form.name,
        bio: form.bio,
        location: form.location,
        experience: form.experience,
        iko_cert_number: form.iko_cert_number,
        photo_url: form.photo_url,
        cover_url: form.cover_url,
        languages: form.languages,
        specialties: form.specialties,
        pricing: form.pricing,
        whatsapp: form.whatsapp,
        instagram: form.instagram,
        website: form.website,
        contact_number: form.contact_number,
      })
      .eq("id", instructor.id)

    setSaving(false)

    if (updateError) {
      setError("Failed to save: " + updateError.message)
      return
    }

    setSuccess(true)
    setEditing(false)
    router.refresh()
  }

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/auth")
  }

  const fields = [
    { label: "Full Name", field: "name", value: form.name, required: true },
    { label: "Location", field: "location", value: form.location, required: true },
    { label: "Experience", field: "experience", value: form.experience },
    { label: "IKO Cert Number", field: "iko_cert_number", value: form.iko_cert_number },
    { label: "Languages", field: "languages", value: form.languages },
    { label: "Specialties", field: "specialties", value: form.specialties },
    { label: "Pricing", field: "pricing", value: form.pricing },
    { label: "Contact Number", field: "contact_number", value: form.contact_number },
    { label: "WhatsApp", field: "whatsapp", value: form.whatsapp },
    { label: "Instagram", field: "instagram", value: form.instagram },
    { label: "Website", field: "website", value: form.website },
    { label: "Photo URL", field: "photo_url", value: form.photo_url },
    { label: "Cover Image URL", field: "cover_url", value: form.cover_url },
  ]

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh" }}>

      {/* Cover */}
      <div style={{
        height: 220,
        background: form.cover_url
          ? `url(${form.cover_url}) center/cover no-repeat`
          : "linear-gradient(160deg, #0a4f6e 0%, #1a1a20 100%)",
        position: "relative",
        borderBottom: "1px solid #1f1f24"
      }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
        <div style={{
          position: "absolute", bottom: -36, left: "2.5rem",
          width: 72, height: 72, borderRadius: "50%",
          background: form.photo_url ? `url(${form.photo_url}) center/cover` : "#1a1a20",
          border: "3px solid #0c0c0e",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.8rem", fontWeight: 700, color: "#c9a84c",
          fontFamily: "Georgia, serif",
        }}>
          {!form.photo_url && form.name.charAt(0)}
        </div>
      </div>

      <div style={{ padding: "4rem 2.5rem", maxWidth: 700, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "2.5rem" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 0.5rem", fontWeight: 600 }}>
              Instructor portal
            </p>
            <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "2.2rem", fontWeight: 900, margin: 0, letterSpacing: "-1px" }}>
              {form.name}
            </h1>
            <p style={{ color: "#6b6b75", fontSize: "13px", margin: "0.3rem 0 0" }}>{form.location}</p>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            {!editing ? (
              <button onClick={() => setEditing(true)} style={outlineBtn}>Edit profile</button>
            ) : (
              <>
                <button onClick={() => { setEditing(false); setError("") }} style={outlineBtn}>Cancel</button>
                <button onClick={handleSave} disabled={saving} style={goldBtn}>
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Feedback */}
        {success && (
          <p style={{ color: "#4ade80", fontSize: "13px", background: "#0f1f14", padding: "10px 14px", borderRadius: 6, marginBottom: "1.5rem" }}>
            Profile updated successfully ✓
          </p>
        )}
        {error && (
          <p style={{ color: "#e05c5c", fontSize: "13px", background: "#1f1215", padding: "10px 14px", borderRadius: 6, marginBottom: "1.5rem" }}>
            {error}
          </p>
        )}

        {/* Fields grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#1a1a20", marginBottom: "2rem" }}>
          {fields.map(item => (
            <div key={item.field} style={{ background: "#0c0c0e", padding: "1.25rem" }}>
              <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.5rem" }}>
                {item.label}{item.required && <span style={{ color: "#c9a84c" }}> *</span>}
              </p>
              {editing ? (
                <input
                  value={item.value}
                  onChange={e => set(item.field, e.target.value)}
                  style={inputStyle}
                  placeholder={item.required ? "Required" : "Optional"}
                />
              ) : (
                <p style={{ color: item.value ? "#f0ede6" : "#3a3a42", fontSize: "14px", margin: 0, wordBreak: "break-all" }}>
                  {item.value || "Not set"}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Bio */}
        <div style={{ background: "#0c0c0e", border: "1px solid #1a1a20", padding: "1.25rem", marginBottom: "3rem" }}>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.5rem" }}>
            Bio
          </p>
          {editing ? (
            <textarea
              value={form.bio}
              onChange={e => set("bio", e.target.value)}
              rows={4}
              placeholder="Tell clients about yourself..."
              style={{ ...inputStyle, resize: "vertical", width: "100%", boxSizing: "border-box" }}
            />
          ) : (
            <p style={{ color: form.bio ? "#f0ede6" : "#3a3a42", fontSize: "14px", margin: 0, lineHeight: 1.7 }}>
              {form.bio || "No bio yet — click Edit profile to add one"}
            </p>
          )}
        </div>

        {/* Bookings */}
        <div>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 1rem" }}>
            Upcoming bookings ({bookings.length})
          </p>
          {bookings.length === 0 ? (
            <div style={{ background: "#111116", border: "1px solid #1f1f24", borderRadius: 8, padding: "2rem", color: "#3a3a42", fontSize: "14px", textAlign: "center" }}>
              No bookings yet
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#1a1a20" }}>
              {bookings.map(b => (
                <div key={b.id} style={{ background: "#0c0c0e", padding: "1.25rem", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
                  <div>
                    <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 0.3rem" }}>Client</p>
                    <p style={{ color: "#f0ede6", fontSize: "14px", margin: 0 }}>{b.client_name}</p>
                    <p style={{ color: "#6b6b75", fontSize: "12px", margin: "2px 0 0" }}>{b.client_email}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 0.3rem" }}>Date</p>
                    <p style={{ color: "#f0ede6", fontSize: "14px", margin: 0 }}>{b.date}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 0.3rem" }}>Time</p>
                    <p style={{ color: "#f0ede6", fontSize: "14px", margin: 0 }}>{b.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button onClick={handleSignOut} style={{ ...outlineBtn, marginTop: "3rem" }}>
          Sign out
        </button>

      </div>
    </main>
  )
}

const inputStyle: React.CSSProperties = {
  background: "#111116", border: "1px solid #2a2a32", borderRadius: 4,
  padding: "8px 10px", color: "#f0ede6", fontSize: "14px",
  outline: "none", width: "100%", boxSizing: "border-box",
}

const outlineBtn: React.CSSProperties = {
  background: "none", border: "1px solid #2a2a32", color: "#6b6b75",
  padding: "8px 16px", borderRadius: 6, cursor: "pointer", fontSize: "13px",
}

const goldBtn: React.CSSProperties = {
  background: "#c9a84c", border: "none", color: "#0c0c0e",
  padding: "8px 16px", borderRadius: 6, cursor: "pointer",
  fontSize: "13px", fontWeight: 700,
}