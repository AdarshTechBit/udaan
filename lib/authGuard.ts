import { supabase } from "@/supabase/supabaseClient"

export async function requireAuth(role: "worker" | "employer") {
  const { data } = await supabase.auth.getUser()

  if (!data.user) throw new Error("Unauthorized")

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single()

  if (profile?.role !== role) throw new Error("Forbidden")
}