"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabaseBrowser } from "@/lib/supabase-browser"

type Role = "client" | "instructor" | "kitecenter"
type Mode = "login" | "signup"

const roles = [
  { id: "client",     label: "Client",      desc: "Book instructors & leave reviews" },
  { id: "instructor", label: "Instructor",  desc: "List yourself & manage bookings" },
  { id: "kitecenter", label: "Kite Center", desc: "Manage your center & packages" },
] as const

export default function AuthPage() {
  const router = useRouter()
  const [step, setStep]       = useState<"idle" | "roles" | "form">("idle")
  const [mode, setMode]       = useState<Mode>("login")
  const [role, setRole]       = useState<Role | null>(null)
  const [error, setError]     = useState("")
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: "", email: "", password: "",
    ikoCertNumber: "",
    centerName: "", location: "", hasAccommodation: false,
  })

  function set(field: string, value: string | boolean) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleModeClick(m: Mode) {
    setMode(m)
    setRole(null)
    setStep("roles")
    setError("")
  }

  function handleRoleClick(r: Role) {
    setRole(r)
    setStep("form")
  }

  function handleBack() {
    setStep("roles")
    setRole(null)
    setError("")
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!role) return
    setLoading(true)
    setError("")

    const destinations: Record<Role, string> = {
      client:     "/client/dashboard",
      instructor: "/instructor/dashboard",
      kitecenter: "/kitecenter/dashboard",
    }

    if (mode === "signup") {
      // Step 1 — create auth user
      const { data, error: signUpError } = await supabaseBrowser.auth.signUp({
        email: form.email,
        password: form.password,
      })

      if (signUpError) { setError(signUpError.message); setLoading(false); return }

      const user = data.user
      if (!user) { setError("Signup failed, try again."); setLoading(false); return }

      // Step 2 — create profile row
      const { error: profileError } = await supabaseBrowser.from("profiles").insert({
        id: user.id,
        role,
        name: role === "kitecenter" ? form.centerName : form.name,
        email: form.email,
      })

      if (profileError) { setError("Profile error: " + profileError.message); setLoading(false); return }

      // Step 3 — role specific row
      if (role === "instructor") {
        const slug = form.name.toLowerCase().replace(/\s+/g, "-") + "-" + user.id.slice(0, 6)
        const { error: instructorError } = await supabaseBrowser.from("instructors").insert({
          user_id: user.id,
          name: form.name,
          slug,
          location: "",
          experience: "",
          iko_cert_number: form.ikoCertNumber,
        })
        if (instructorError) { setError("Instructor error: " + instructorError.message); setLoading(false); return }
      }

      if (role === "kitecenter") {
  const slug = form.centerName.toLowerCase().replace(/\s+/g, "-") + "-" + user.id.slice(0, 6)  // ← add this
  const { error: centerError } = await supabaseBrowser.from("kite_centers").insert({
    user_id: user.id,
    name: form.centerName,
    slug,           // ← add this
    location: form.location,
    has_accommodation: form.hasAccommodation,
  })
  if (centerError) { setError("Kite center error: " + centerError.message); setLoading(false); return }
}

      // Step 4 — wait for session cookie then redirect
      await new Promise(r => setTimeout(r, 500))
      router.refresh()
      router.push(destinations[role])
      setLoading(false)
      return
    }

    // Login flow
    const { error: loginError } = await supabaseBrowser.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    })

    if (loginError) { setError(loginError.message); setLoading(false); return }

    await new Promise(r => setTimeout(r, 500))
    router.refresh()
    router.push(destinations[role])
    setLoading(false)
  }

  return (
    <main style={{
      background: "#0c0c0e", minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem"
    }}>
      <div style={{ width: "100%", maxWidth: 460 }}>

        <p style={{ fontSize: "11px", letterSpacing: "0.35em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 0.75rem", fontWeight: 600 }}>
          Kite surfing platform
        </p>
        <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "2rem", fontWeight: 900, margin: "0 0 2.5rem", letterSpacing: "-0.5px" }}>
          Welcome to <span style={{ color: "#c9a84c" }}>KiteLink</span>
        </h1>

        {/* Step 1 — idle */}
        {step === "idle" && (
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => handleModeClick("signup")} style={primaryBtn}>
              Create account
            </button>
            <button onClick={() => handleModeClick("login")} style={secondaryBtn}>
              Sign in
            </button>
          </div>
        )}

        {/* Step 2 — role selector */}
        {step === "roles" && (
          <div>
            <p style={{ fontSize: "11px", color: "#6b6b75", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 1rem" }}>
              {mode === "signup" ? "I am signing up as a..." : "I am signing in as a..."}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {roles.map(r => (
                <button
                  key={r.id}
                  onClick={() => handleRoleClick(r.id as Role)}
                  style={{
                    background: "#111116", border: "1px solid #2a2a32",
                    borderRadius: 8, padding: "1rem 1.25rem", cursor: "pointer",
                    textAlign: "left", display: "flex", alignItems: "center",
                    justifyContent: "space-between", transition: "border-color 0.15s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "#c9a84c")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "#2a2a32")}
                >
                  <div>
                    <p style={{ color: "#f0ede6", fontSize: "14px", fontWeight: 700, margin: "0 0 3px" }}>{r.label}</p>
                    <p style={{ color: "#6b6b75", fontSize: "12px", margin: 0 }}>{r.desc}</p>
                  </div>
                  <span style={{ color: "#c9a84c", fontSize: "18px" }}>→</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep("idle")}
              style={{ background: "none", border: "none", color: "#6b6b75", cursor: "pointer", fontSize: "13px", marginTop: "1.25rem", padding: 0 }}
            >
              ← Back
            </button>
          </div>
        )}

        {/* Step 3 — form */}
        {step === "form" && role && (
          <div>
            <p style={{ fontSize: "11px", color: "#6b6b75", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 1.25rem" }}>
              {mode === "signup" ? `Signing up as ${role}` : `Signing in as ${role}`}
            </p>

            {error && (
              <p style={{ color: "#e05c5c", fontSize: "13px", background: "#1f1215", padding: "10px 14px", borderRadius: 6, marginBottom: "1rem" }}>
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {mode === "signup" && role === "client" && (
                <input placeholder="Full name" value={form.name} onChange={e => set("name", e.target.value)} required style={inputStyle} />
              )}

              {mode === "signup" && role === "instructor" && (<>
                <input placeholder="Full name" value={form.name} onChange={e => set("name", e.target.value)} required style={inputStyle} />
                <input placeholder="IKO Certificate number" value={form.ikoCertNumber} onChange={e => set("ikoCertNumber", e.target.value)} required style={inputStyle} />
              </>)}

              {mode === "signup" && role === "kitecenter" && (<>
                <input placeholder="Kite center name" value={form.centerName} onChange={e => set("centerName", e.target.value)} required style={inputStyle} />
                <input placeholder="Location (e.g. Kalpitiya, Sri Lanka)" value={form.location} onChange={e => set("location", e.target.value)} required style={inputStyle} />
                <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "10px 14px", background: "#111116", border: "1px solid #2a2a32", borderRadius: 6 }}>
                  <input
                    type="checkbox"
                    checked={form.hasAccommodation}
                    onChange={e => set("hasAccommodation", e.target.checked)}
                    style={{ accentColor: "#c9a84c", width: 15, height: 15 }}
                  />
                  <span style={{ color: "#f0ede6", fontSize: "13px" }}>We offer accommodation / resort packages</span>
                </label>
              </>)}

              <input type="email" placeholder="Email" value={form.email} onChange={e => set("email", e.target.value)} required style={inputStyle} />
              <input type="password" placeholder="Password" value={form.password} onChange={e => set("password", e.target.value)} required style={inputStyle} />

              <button type="submit" disabled={loading} style={primaryBtn}>
                {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
              </button>
            </form>

            <button
              onClick={handleBack}
              style={{ background: "none", border: "none", color: "#6b6b75", cursor: "pointer", fontSize: "13px", marginTop: "1.25rem", padding: 0 }}
            >
              ← Change role
            </button>
          </div>
        )}

      </div>
    </main>
  )
}

const inputStyle: React.CSSProperties = {
  background: "#0c0c0e", border: "1px solid #2a2a32", borderRadius: 6,
  padding: "10px 14px", color: "#f0ede6", fontSize: "14px", outline: "none",
}

const primaryBtn: React.CSSProperties = {
  background: "#c9a84c", border: "none", borderRadius: 6,
  padding: "11px 24px", color: "#0c0c0e", fontSize: "14px",
  fontWeight: 700, cursor: "pointer", width: "100%",
}

const secondaryBtn: React.CSSProperties = {
  background: "transparent", border: "1px solid #2a2a32", borderRadius: 6,
  padding: "11px 24px", color: "#f0ede6", fontSize: "14px",
  fontWeight: 600, cursor: "pointer", width: "100%",
}