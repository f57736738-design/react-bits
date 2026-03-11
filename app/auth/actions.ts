'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function signUp(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string
  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const userType = formData.get('userType') as 'club' | 'player'

  if (password !== confirmPassword) {
    return { error: 'Passwords do not match' }
  }

  const supabase = await createClient()
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      data: {
        first_name: firstName,
        last_name: lastName,
        user_type: userType,
      },
    },
  })

  if (error) {
    return { error: error.message }
  }

  // Create club or player profile
  if (data.user) {
    if (userType === 'club') {
      const { error: clubError } = await supabase.from('clubs').insert({
        id: data.user.id,
        name: firstName,
        founded_year: new Date().getFullYear(),
      })
      
      if (clubError) {
        return { error: clubError.message }
      }
    } else {
      const { error: playerError } = await supabase.from('players').insert({
        id: data.user.id,
        name: `${firstName} ${lastName}`,
        position: 'Forward',
        number: 0,
      })
      
      if (playerError) {
        return { error: playerError.message }
      }
    }
  }

  redirect('/auth/sign-up-success')
}

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const supabase = await createClient()
  
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/protected/dashboard')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
