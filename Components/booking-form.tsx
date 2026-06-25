"use client"

import { useState } from "react"

type Props = {
  instructorId: string
  clientName?: string
  clientEmail?: string
}

export default function BookingForm({ instructorId, clientName = "", clientEmail = "" }: Props) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const isLoggedIn = !!clientName && !!clientEmail

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    formData.append("instructor_id", instructorId)

    const res = await fetch("/api/bookings", {
      method: "POST",
      body: formData,
    })

    setLoading(false)

    if (res.ok) {
      setSuccess(true)
      ;(e.target as HTMLFormElement).reset()
    } else {
      const data = await res.json()
      setError(data.error ?? "Booking failed, please try again.")
    }
  }

  return (
    <div>
      {success && (
        <p style={{ color: "#4ade80", fontSize: "13px", background: "#0f1f14", padding: "10px 14px", borderRadius: 6, marginBottom: "1rem" }}>
          Booking confirmed 🎉 Check your dashboard for details.
        </p>
      )}
      {error && (
        <p style={{ color: "#e05c5c", fontSize: "13px", background: "#1f1215", padding: "10px 14px", borderRadius: 6, marginBottom: "1rem" }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>

        {/* Name field — prefilled and readonly if logged in */}
        <div>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.4rem" }}>
            Your name
          </p>
          <input
            name="name"
            defaultValue={clientName}
            readOnly={isLoggedIn}
            required
            style={{
              ...inputStyle,
              background: isLoggedIn ? "#0a0a0c" : "#0c0c0e",
              color: isLoggedIn ? "#6b6b75" : "#f0ede6",
              cursor: isLoggedIn ? "not-allowed" : "text",
            }}
          />
        </div>

        {/* Email field — prefilled and readonly if logged in */}
        <div>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.4rem" }}>
            Email
          </p>
          <input
            name="email"
            type="email"
            defaultValue={clientEmail}
            readOnly={isLoggedIn}
            required
            style={{
              ...inputStyle,
              background: isLoggedIn ? "#0a0a0c" : "#0c0c0e",
              color: isLoggedIn ? "#6b6b75" : "#f0ede6",
              cursor: isLoggedIn ? "not-allowed" : "text",
            }}
          />
        </div>

        {isLoggedIn && (
          <p style={{ fontSize: "12px", color: "#3a3a42", margin: "0 0 4px" }}>
            ✓ Booking as {clientName}
          </p>
        )}

        <div>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.4rem" }}>
            Date
          </p>
          <input name="date" type="date" required style={inputStyle} />
        </div>

        <div>
          <p style={{ fontSize: "11px", color: "#3a3a42", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 0.4rem" }}>
            Time
          </p>
          <input name="time" type="time" required style={inputStyle} />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            background: loading ? "#a08030" : "#c9a84c",
            border: "none", borderRadius: 6,
            padding: "11px", color: "#0c0c0e",
            fontSize: "14px", fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 4, transition: "background 0.2s"
          }}
        >
          {loading ? "Booking..." : "Book Instructor"}
        </button>
      </form>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  background: "#0c0c0e",
  border: "1px solid #2a2a32",
  borderRadius: 6,
  padding: "10px 14px",
  color: "#f0ede6",
  fontSize: "14px",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
}