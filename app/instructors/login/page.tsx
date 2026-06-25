"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabaseBrowser } from "@/lib/supabase-browser"

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (mode === "signup") {
      const { data, error: signUpError } = await supabaseBrowser.auth.signUp({ email, password })

      if (signUpError) { setError(signUpError.message); setLoading(false); return }

      // Create instructor row linked to the new user
      const user = data.user
      if (user) {
        const slug = name.toLowerCase().replace(/\s+/g, "-") + "-" + user.id.slice(0, 6)
        await supabaseBrowser.from("instructors").insert({
          user_id: user.id,
          name,
          slug,
          location: "",
          experience: "",
        })
      }

      router.push("/instructor/dashboard")
    } else {
      const { error: loginError } = await supabaseBrowser.auth.signInWithPassword({ email, password })
      if (loginError) { setError(loginError.message); setLoading(false); return }
      router.push("/instructor/dashboard")
    }

    setLoading(false)
  }

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: 420, padding: "2.5rem", background: "#111116", border: "1px solid #1f1f24", borderRadius: 12 }}>

        <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase", margin: "0 0 1rem" }}>
          Instructor portal
        </p>
        <h1 style={{ fontFamily: "Georgia, serif", color: "#f0ede6", fontSize: "1.8rem", fontWeight: 900, margin: "0 0 2rem", letterSpacing: "-0.5px" }}>
          {mode === "login" ? "Welcome back" : "Join as instructor"}
        </h1>

        {error && (
          <p style={{ color: "#e05c5c", fontSize: "13px", marginBottom: "1rem", background: "#1f1215", padding: "10px 14px", borderRadius: 6 }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {mode === "signup" && (
            <input
              placeholder="Full name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              style={inputStyle}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={inputStyle}
          />
          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <p style={{ fontSize: "13px", color: "#6b6b75", marginTop: "1.5rem", textAlign: "center" }}>
          {mode === "login" ? "New instructor? " : "Already have an account? "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            style={{ background: "none", border: "none", color: "#c9a84c", cursor: "pointer", fontSize: "13px", padding: 0 }}
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </button>
        </p>
      </div>
    </main>
  )
}

const inputStyle: React.CSSProperties = {
  background: "#0c0c0e", border: "1px solid #2a2a32", borderRadius: 6,
  padding: "10px 14px", color: "#f0ede6", fontSize: "14px", outline: "none"
}

const buttonStyle: React.CSSProperties = {
  background: "#c9a84c", border: "none", borderRadius: 6,
  padding: "11px", color: "#0c0c0e", fontSize: "14px",
  fontWeight: 700, cursor: "pointer", marginTop: 4
}