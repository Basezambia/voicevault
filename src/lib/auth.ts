// Simple auth for MVP - auto-login
// In production, replace with proper authentication

import { cookies } from 'next/headers'

const DEMO_USER = {
  id: 'demo-user-1',
  email: 'demo@voicevault.com',
  name: 'Demo User',
  avatar: null,
  bio: 'Preserving family memories through voice',
}

export async function getCurrentUser() {
  // For MVP, always return demo user
  // In production, check session/JWT from cookies
  return DEMO_USER
}

export async function setUserSession(userId: string) {
  const cookieStore = await cookies()
  cookieStore.set('user_id', userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  })
}

export async function clearUserSession() {
  const cookieStore = await cookies()
  cookieStore.delete('user_id')
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}
