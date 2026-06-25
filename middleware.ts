import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value)
            response.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  // Refresh session
  const { data: { user } } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname

  const protectedRoutes = [
    "/instructor/dashboard",
    "/client/dashboard",
    "/kitecenter/dashboard",
  ]

  const isProtected = protectedRoutes.some(r => path.startsWith(r))

  // Not logged in trying to access protected route
  if (!user && isProtected) {
    return NextResponse.redirect(new URL("/auth", request.url))
  }

  // Logged in trying to access /auth — only redirect if profile exists
  if (user && path === "/auth") {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()

    // If no profile yet, let them stay on /auth to complete signup
    if (!profile) return response

    const destinations: Record<string, string> = {
      instructor: "/instructor/dashboard",
      client: "/client/dashboard",
      kitecenter: "/kitecenter/dashboard",
    }

    const destination = destinations[profile.role]
    if (!destination) return response

    return NextResponse.redirect(new URL(destination, request.url))
  }

  return response
}

export const config = {
  matcher: [
    "/instructor/dashboard/:path*",
    "/client/dashboard/:path*",
    "/kitecenter/dashboard/:path*",
    "/auth",
  ],
}