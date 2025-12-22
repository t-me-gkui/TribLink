"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const isLoggedIn = useAuth((s) => s.isLoggedIn)

  useEffect(() => {
    // Allow unauthenticated users to access login and signup pages
    if (!isLoggedIn && pathname !== "/login" && pathname !== "/signup") {
      router.push("/login")
    }
  }, [isLoggedIn, pathname, router])

  // If not logged in and the user is not on login/signup, render nothing while redirecting.
  // If the user is on /login or /signup, allow rendering so they can sign in.
  if (!isLoggedIn && pathname !== "/login" && pathname !== "/signup") return null

  return <>{children}</>
}
