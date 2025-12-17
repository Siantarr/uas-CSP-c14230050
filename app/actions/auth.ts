'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const supabase = await createClient()
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return redirect('/login?error=Email dan Password wajib diisi')
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return redirect('/login?error=Email atau Password salah')
  }

  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return redirect('/register?error=Email dan Password wajib diisi')
  }

  if (password.length < 6) {
    return redirect('/register?error=Password minimal 6 karakter')
  }

  const { error } = await supabase.auth.signUp({
    email,
    password ,
  })

  if (error) {
    return redirect(`/register?error=${error.message}`)
  }

  redirect('/login?message=Registrasi berhasil / Email sudah terdaftar! Silakan login.')
}

export async function signout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}