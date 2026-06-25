import { supabase } from "@/lib/supabase"
import BookingForm from "@/Components/booking-form"

type Props = {
  params: Promise<{ kitecenterId: string }>
}

export default async function KiteCenterProfile({ params }: Props) {
  const { kitecenterId: rawId } = await params

  const kitecenterId = decodeURIComponent(rawId)
    .trim()
    .toLowerCase()

  const { data: kitecenter, error } = await supabase
    .from("kite_centers")
    .select("*")
    .eq("slug", kitecenterId)
    .single()

  if (error || !kitecenter) {
    return (
      <main
        style={{
          background: "#0c0c0e",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p
          style={{
            color: "#6b6b75",
            fontFamily: "Georgia, serif",
            fontSize: "1.5rem",
          }}
        >
          Kite center not found
        </p>
      </main>
    )
  }

  return (
    <main style={{ background: "#0c0c0e", minHeight: "100vh" }}>
      
      {/* Cover */}
      <div
        style={{
          height: 260,
          background: kitecenter.cover_url
            ? `url(${kitecenter.cover_url}) center/cover no-repeat`
            : "linear-gradient(160deg, #0a4f6e 0%, #1a1a20 100%)",
          position: "relative",
          borderBottom: "1px solid #1f1f24",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
          }}
        />

        {/* Profile photo */}
        <div
          style={{
            position: "absolute",
            bottom: -36,
            left: "2.5rem",
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: kitecenter.photo_url
              ? `url(${kitecenter.photo_url}) center/cover`
              : "#1a1a20",
            border: "3px solid #0c0c0e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.8rem",
            fontWeight: 700,
            color: "#c9a84c",
            fontFamily: "Georgia, serif",
          }}
        >
          {!kitecenter.photo_url && kitecenter.name.charAt(0)}
        </div>
      </div>

      <div
        style={{
          padding: "4rem 2.5rem",
          maxWidth: 720,
          margin: "0 auto",
        }}
      >

        {/* Header */}
        <div style={{ marginBottom: "1.5rem" }}>
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "#c9a84c",
              textTransform: "uppercase",
              margin: "0 0 0.5rem",
              fontWeight: 600,
            }}
          >
            Kite Center
          </p>

          <h1
            style={{
              fontFamily: "Georgia, serif",
              color: "#f0ede6",
              fontSize: "2.5rem",
              fontWeight: 900,
              margin: "0 0 0.4rem",
              letterSpacing: "-1px",
            }}
          >
            {kitecenter.name}
          </h1>

          <p
            style={{
              color: "#6b6b75",
              fontSize: "14px",
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>

            {kitecenter.location}
          </p>
        </div>

        {/* Badges */}
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          {kitecenter.experience && (
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: 4,
                background: "#1a1a20",
                color: "#c9a84c",
                border: "1px solid #2a2a32",
              }}
            >
              {kitecenter.experience} experience
            </span>
          )}

          {kitecenter.iko_cert_number && (
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: 4,
                background: "#1a1a20",
                color: "#c9a84c",
                border: "1px solid #2a2a32",
              }}
            >
              IKO Certified
            </span>
          )}

          {kitecenter.languages && (
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: 4,
                background: "#1a1a20",
                color: "#6b6b75",
                border: "1px solid #2a2a32",
              }}
            >
              🌍 {kitecenter.languages}
            </span>
          )}

          {kitecenter.specialties && (
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: 4,
                background: "#1a1a20",
                color: "#6b6b75",
                border: "1px solid #2a2a32",
              }}
            >
              ⚡ {kitecenter.specialties}
            </span>
          )}
        </div>

        {/* Bio */}
        {kitecenter.bio && (
          <div
            style={{
              marginBottom: "2rem",
              borderLeft: "2px solid #2a2a32",
              paddingLeft: "1.25rem",
            }}
          >
            <p
              style={{
                color: "#a0a0aa",
                fontSize: "15px",
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              {kitecenter.bio}
            </p>
          </div>
        )}

        {/* Pricing */}
        {kitecenter.pricing && (
          <div
            style={{
              background: "#111116",
              border: "1px solid #1f1f24",
              borderRadius: 8,
              padding: "1.25rem",
              marginBottom: "2rem",
            }}
          >
            <p
              style={{
                fontSize: "11px",
                color: "#3a3a42",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                margin: "0 0 0.4rem",
              }}
            >
              Pricing
            </p>

            <p
              style={{
                color: "#f0ede6",
                fontSize: "14px",
                margin: 0,
              }}
            >
              {kitecenter.pricing}
            </p>
          </div>
        )}

        {/* Contact Locked */}
        <div
          style={{
            background: "#111116",
            border: "1px solid #1f1f24",
            borderRadius: 8,
            padding: "1.5rem",
            marginBottom: "2.5rem",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              color: "#3a3a42",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              margin: "0 0 0.75rem",
            }}
          >
            Contact
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                flex: 1,
                background: "#0c0c0e",
                border: "1px solid #2a2a32",
                borderRadius: 6,
                padding: "10px 14px",
                color: "#3a3a42",
                fontSize: "13px",
                filter: "blur(4px)",
                userSelect: "none",
              }}
            >
              +94 77 *** ****
            </div>

            <p
              style={{
                color: "#6b6b75",
                fontSize: "12px",
                margin: 0,
              }}
            >
              Book to unlock contact
            </p>
          </div>
        </div>

        {/* Booking */}
        <div
          style={{
            borderTop: "1px solid #1f1f24",
            paddingTop: "2rem",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "#c9a84c",
              textTransform: "uppercase",
              margin: "0 0 1.5rem",
              fontWeight: 600,
            }}
          >
            Book a session
          </p>

          <BookingForm instructorId={kitecenter.id} />
        </div>

        {/* Back */}
        <a
          href="/kitecenters"
          style={{
            color: "#6b6b75",
            fontSize: "13px",
            textDecoration: "none",
            display: "block",
            marginTop: "2rem",
          }}
        >
          ← Back to kite centers
        </a>
      </div>
    </main>
  )
}