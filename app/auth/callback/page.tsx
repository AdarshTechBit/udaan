"use client"

import { useEffect } from "react"
import { supabase } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export default function AuthCallback() {
  const router = useRouter()

  useEffect(() => {
    const handleAuth = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (error || !data.session) {
        console.error("Auth error", error)
        router.push("/login")
        return
      }

      // user is logged in successfully
      router.push("/login") // goes back to role selection
    }

    handleAuth()
  }, [router])

  return <p className="p-4 text-center">Signing you in...</p>
}