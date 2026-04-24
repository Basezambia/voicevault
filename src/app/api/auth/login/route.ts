import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { setUserSession } from '@/lib/auth'

export async function POST() {
  try {
    // For MVP, auto-create/login demo user
    const demoEmail = 'demo@voicevault.com'
    
    let user = await prisma.user.findUnique({
      where: { email: demoEmail },
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          email: demoEmail,
          name: 'Demo User',
          bio: 'Preserving family memories through voice',
        },
      })
    }

    await setUserSession(user.id)

    return NextResponse.json({ 
      success: true, 
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        bio: user.bio,
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Failed to login' },
      { status: 500 }
    )
  }
}
