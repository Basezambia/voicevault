import { NextResponse } from 'next/server'

export async function GET() {
  const apiKey = process.env.ELEVENLABS_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      { error: 'ElevenLabs API key not configured' },
      { status: 500 }
    )
  }

  try {
    const response = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: {
        'xi-api-key': apiKey,
      },
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('ElevenLabs API error:', errorData)
      return NextResponse.json(
        { error: 'Failed to fetch voices from ElevenLabs' },
        { status: response.status }
      )
    }

    const data = await response.json()

    // Transform the response to a simpler format
    const voices = (data.voices || []).map(
      (voice: {
        voice_id: string
        name: string
        category?: string
        labels?: Record<string, string>
        preview_url?: string
        description?: string
      }) => ({
        id: voice.voice_id,
        name: voice.name,
        category: voice.category || 'cloned',
        accent: voice.labels?.accent || 'american',
        gender: voice.labels?.gender || 'neutral',
        age: voice.labels?.age || 'adult',
        useCase: voice.labels?.use_case || 'general',
        previewUrl: voice.preview_url || null,
        description: voice.description || '',
      })
    )

    return NextResponse.json({ voices })
  } catch (error) {
    console.error('Error fetching voices:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
