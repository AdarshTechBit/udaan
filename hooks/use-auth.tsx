"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface User {
  phone: string
  role: "worker" | "employer"
}

export function useAuth() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const userStr = localStorage.getItem("udaan_user")

    if (userStr) {
      try {
        const userData = JSON.parse(userStr)
        setUser(userData)
      } catch {
        setUser(null)
      }
    }

    setIsLoading(false)
  }, [])

  const logout = () => {
    localStorage.removeItem("udaan_user")
    setUser(null)
    router.push("/login")
  }

  return { user, isLoading, logout }
}
