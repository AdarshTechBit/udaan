"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: "worker" | "employer"
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    const userStr = localStorage.getItem("udaan_user")

    if (!userStr) {
      router.push("/login")
      return
    }

    try {
      const user = JSON.parse(userStr)

      if (requiredRole && user.role !== requiredRole) {
        router.push("/login")
        return
      }

      setIsAuthorized(true)
    } catch {
      router.push("/login")
    }
  }, [router, requiredRole])

  if (!isAuthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
