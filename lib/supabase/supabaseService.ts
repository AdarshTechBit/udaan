import { supabase } from './client'

/* ---------- AUTH ---------- */
export const sendOTP = async (phone: string) => {
  return supabase.auth.signInWithOtp({ phone })
}

export const verifyOTP = async (phone: string, otp: string) => {
  return supabase.auth.verifyOtp({
    phone,
    token: otp,
    type: 'sms',
  })
}

export const getUser = async () => {
  const { data } = await supabase.auth.getUser()
  return data.user
}

// Send magic link to email
export const sendMagicLink = async (email: string) => {
  return await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: "http://localhost:3000/auth/callback",
    },
  })
}

/* ---------- PROFILES ---------- */
export const createWorkerProfile = async (payload: any) => {
  return supabase.from('worker_profiles').insert(payload)
}

export const createEmployerProfile = async (payload: any) => {
  return supabase.from('employer_profiles').insert(payload)
}

/* ---------- JOBS ---------- */
export const postJob = async (payload: any) => {
  return supabase.from('jobs').insert(payload)
}

export const getJobs = async () => {
  return supabase.from('jobs').select('*').order('created_at', { ascending: false })
}

/* ---------- APPLICATIONS ---------- */
export const applyJob = async (jobId: string, workerId: string) => {
  return supabase.from('applications').insert({
    job_id: jobId,
    worker_id: workerId,
    status: 'applied',
  })
}

export const getEmployerApplications = async (employerId: string) => {
  return supabase
    .from('applications')
    .select('*, jobs(*)')
    .eq('jobs.employer_id', employerId)
}