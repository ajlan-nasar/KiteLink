"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabaseBrowser } from "@/lib/supabase-browser"

type Center = {
  id: string
  name: string
  location: string
  description: string | null
  google_maps_link: string | null
  contact_number: string | null
  whatsapp: string | null
  website: string | null
  instagram: string | null
  facebook: string | null
  tiktok: string | null
  youtube: string | null
  has_accommodation: boolean
  logo_url: string | null
  cover_url: string | null
}

type Props = { center: Center }

export default function KiteCenterDashboardClient({ center }: Props) {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  
  

 const [form, setForm] = useState({
  name: center.name ?? "",
  location: center.location ?? "",
  description: center.description ?? "",
  google_maps_link: center.google_maps_link ?? "",
  contact_number: center.contact_number ?? "",
  whatsapp: center.whatsapp ?? "",
  website: center.website ?? "",
  instagram: center.instagram ?? "",
  facebook: center.facebook ?? "",
  tiktok: center.tiktok ?? "",
  youtube: center.youtube ?? "",
  has_accommodation: center.has_accommodation ?? false,
  logo_url: center.logo_url ?? "",
  cover_url: center.cover_url ?? "",
})

  function set(field: string, value: string | boolean) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSave() {
    setSaving(true)
    setError("")
    setSuccess(false)

    const { error: updateError } = await supabaseBrowser
      .from("kite_centers")
      .update(form)
      .eq("id", center.id)

    setSaving(false)

    if (updateError) { setError("Failed to save: " + updateError.message); return }

    setSuccess(true)
    setEditing(false)
    router.refresh()
  }

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/auth")
  }

const fields = [
  { label: "Center Name", field: "name", value: form.name, required: true },
  { label: "Location", field: "location", value: form.location, required: true },
  { label: "Contact Number", field: "contact_number", value: form.contact_number },
  { label: "WhatsApp", field: "whatsapp", value: form.whatsapp },
  { label: "Google Maps Link", field: "google_maps_link", value: form.google_maps_link },
  { label: "Website", field: "website", value: form.website },
  { label: "Instagram", field: "instagram", value: form.instagram, required: true },
  { label: "Facebook", field: "facebook", value: form.facebook },
  { label: "TikTok", field: "tiktok", value: form.tiktok },
  { label: "YouTube", field: "youtube", value: form.youtube },
  { label: "Logo URL", field: "logo_url", value: form.logo_url },
  { label: "Cover Image URL", field: "cover_url", value: form.cover_url },
]

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh", padding: "4rem 2.5rem" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "3rem" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 0.5rem", fontWeight: 600 }}>
              Kite center portal
            </p>
            <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "2.5rem", fontWeight: 900, margin: 0, letterSpacing: "-1px" }}>
              {form.name}
            </h1>
            <p style={{ color: "#6b6b75", fontSize: "13px", margin: "0.4rem 0 0" }}>{form.location}</p>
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

        {/* Description — full width */}
        <div style={{ background: "#0c0c0e", border: "1px solid #1a1a20", padding: "1.25rem", marginBottom: "2rem" }}>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.5rem" }}>
            Description / Bio
          </p>
          {editing ? (
            <textarea
              value={form.description}
              onChange={e => set("description", e.target.value)}
              rows={4}
              placeholder="Tell clients about your kite center..."
              style={{ ...inputStyle, resize: "vertical", width: "100%", boxSizing: "border-box" }}
            />
          ) : (
            <p style={{ color: form.description ? "#f0ede6" : "#3a3a42", fontSize: "14px", margin: 0, lineHeight: 1.7 }}>
              {form.description || "No description yet — click Edit profile to add one"}
            </p>
          )}
        </div>

        {/* Accommodation toggle */}
        <div style={{ background: "#0c0c0e", border: "1px solid #1a1a20", padding: "1.25rem", marginBottom: "3rem" }}>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.75rem" }}>
            Accommodation
          </p>
          {editing ? (
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={form.has_accommodation}
                onChange={e => set("has_accommodation", e.target.checked)}
                style={{ accentColor: "#c9a84c", width: 15, height: 15 }}
              />
              <span style={{ color: "#f0ede6", fontSize: "14px" }}>We offer accommodation / resort packages</span>
            </label>
          ) : (
            <p style={{ color: form.has_accommodation ? "#4ade80" : "#3a3a42", fontSize: "14px", margin: 0 }}>
              {form.has_accommodation ? "✓ Offers accommodation" : "No accommodation offered"}
            </p>
          )}
        </div>

        {/* Sign out */}
        <button onClick={handleSignOut} style={{ ...outlineBtn }}>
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