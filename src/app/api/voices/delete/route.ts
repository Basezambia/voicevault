import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth'

export async function DELETE(request: NextRequest) {
  const apiKey = process.env.ELEVENLABS_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      { error: 'ElevenLabs API key not configured' },
      { status: 500 }
    )
  }

  try {
    const user = await requireAuth()
    const { searchParams } = new URL(request.url)
    const voiceId = searchParams.get('id')

    if (!voiceId) {
      return NextResponse.json(
        { error: 'Voice ID is required' },
        { status: 400 }
      )
    }

    // Find voice and verify ownership
    const voice = await prisma.voice.findUnique({
      where: { id: voiceId },
    })

    if (!voice) {
      return NextResponse.json(
        { error: 'Voice not found' },
        { status: 404 }
      )
    }

    if (voice.userId !== user.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    // Delete from ElevenLabs
    const response = await fetch(
      `https://api.elevenlabs.io/v1/voices/${voice.voiceId}`,
      {
        method: 'DELETE',
        headers: {
          'xi-api-key': apiKey,
        },
      }
    )

    if (!response.ok && response.status !== 404) {
      console.error('ElevenLabs deletion error:', await response.text())
      // Continue with database deletion even if ElevenLabs fails
    }

    // Delete from database
    await prisma.voice.delete({
      where: { id: voiceId },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting voice:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
