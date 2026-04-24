import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const apiKey = process.env.ELEVENLABS_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      { error: 'ElevenLabs API key not configured' },
      { status: 500 }
    )
  }

  try {
    const user = await requireAuth()
    const formData = await request.formData()
    
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const audioFile = formData.get('audio') as File
    const verificationMethod = formData.get('verificationMethod') as string
    const verificationData = formData.get('verificationData') as string

    if (!name || !audioFile) {
      return NextResponse.json(
        { error: 'Name and audio file are required' },
        { status: 400 }
      )
    }

    // Upload audio to ElevenLabs and create voice
    const elevenLabsFormData = new FormData()
    elevenLabsFormData.append('name', name)
    elevenLabsFormData.append('files', audioFile)
    
    if (description) {
      elevenLabsFormData.append('description', description)
    }

    const response = await fetch('https://api.elevenlabs.io/v1/voices/add', {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
      },
      body: elevenLabsFormData,
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('ElevenLabs voice creation error:', errorData)
      return NextResponse.json(
        { error: 'Failed to create voice clone' },
        { status: response.status }
      )
    }

    const data = await response.json()
    const voiceId = data.voice_id

    // Save audio file URL (in production, upload to S3/storage)
    const audioBuffer = await audioFile.arrayBuffer()
    const audioBase64 = Buffer.from(audioBuffer).toString('base64')
    const audioDataUrl = `data:${audioFile.type};base64,${audioBase64}`

    // Create voice record in database
    const voice = await prisma.voice.create({
      data: {
        userId: user.id,
        name,
        description: description || null,
        voiceId,
        audioSampleUrl: audioDataUrl,
        status: 'ready',
        isVerified: !!verificationMethod,
        verificationMethod: verificationMethod || null,
        verificationData: verificationData || null,
      },
    })

    return NextResponse.json({ 
      success: true, 
      voice: {
        id: voice.id,
        name: voice.name,
        voiceId: voice.voiceId,
        status: voice.status,
        isVerified: voice.isVerified,
      }
    })
  } catch (error) {
    console.error('Error cloning voice:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
