'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  Volume2,
  VolumeX,
  Loader2,
  RefreshCw,
  ChevronDown,
  Sparkles,
  Mic,
} from 'lucide-react'
import { toast } from 'sonner'

interface Voice {
  id: string
  name: string
  category: string
  accent: string
  gender: string
  age: string
  useCase: string
  previewUrl: string | null
  description: string
}

const DEMO_TEXTS = [
  "Hello there! I'm so happy to share my story with you today. Let me tell you about the summer of 1965, when everything changed for our family.",
  "When your grandfather and I first met, it was a rainy Tuesday afternoon in downtown Chicago. He was selling newspapers on the corner, and I dropped my umbrella right into his stack.",
  "My dearest grandchildren, always remember: family is not just about blood. It's about the people who show up when you need them most.",
]

export function VoiceSelectorSection() {
  const [voices, setVoices] = useState<Voice[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedVoice, setSelectedVoice] = useState<string>('')
  const [stability, setStability] = useState(50)
  const [similarity, setSimilarity] = useState(75)
  const [generating, setGenerating] = useState(false)
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedDemo, setSelectedDemo] = useState(0)

  // Filter states
  const [genderFilter, setGenderFilter] = useState<string>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const fetchVoices = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/voices')
      if (!res.ok) throw new Error('Failed to fetch voices')
      const data = await res.json()
      setVoices(data.voices || [])
      if (data.voices?.length > 0 && !selectedVoice) {
        // Default to first premade voice
        const premade = data.voices.find(
          (v: Voice) => v.category === 'premade'
        )
        setSelectedVoice(premade?.id || data.voices[0].id)
      }
    } catch {
      toast.error('Failed to load voices. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [selectedVoice])

  useEffect(() => {
    fetchVoices()
  }, [fetchVoices])

  const filteredVoices = voices.filter((v) => {
    if (genderFilter !== 'all' && v.gender !== genderFilter) return false
    if (categoryFilter !== 'all' && v.category !== categoryFilter) return false
    return true
  })

  const currentVoiceObj = voices.find((v) => v.id === selectedVoice)

  const generateSpeech = async () => {
    if (!selectedVoice) {
      toast.error('Please select a voice first')
      return
    }

    // Stop any current playback
    if (currentAudio) {
      currentAudio.pause()
      setIsPlaying(false)
    }

    setGenerating(true)
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: DEMO_TEXTS[selectedDemo],
          voiceId: selectedVoice,
          modelId: 'eleven_multilingual_v2',
          stability: stability / 100,
          similarityBoost: similarity / 100,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Generation failed')
      }

      const audioBlob = await res.blob()
      const audioUrl = URL.createObjectURL(audioBlob)
      const audio = new Audio(audioUrl)

      audio.onplay = () => setIsPlaying(true)
      audio.onended = () => {
        setIsPlaying(false)
        URL.revokeObjectURL(audioUrl)
      }
      audio.onerror = () => {
        toast.error('Playback error. Try a shorter text.')
        setIsPlaying(false)
      }

      setCurrentAudio(audio)
      await audio.play()
      toast.success('Speech generated successfully!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to generate speech')
    } finally {
      setGenerating(false)
    }
  }

  const stopPlayback = () => {
    if (currentAudio) {
      currentAudio.pause()
      currentAudio.currentTime = 0
      setIsPlaying(false)
    }
  }

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-warm-50/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge
            variant="secondary"
            className="mb-4 px-4 py-1.5 bg-amber-100 text-amber-700 border-amber-200/50 text-sm"
          >
            <Mic className="w-3.5 h-3.5 mr-1.5" />
            Live Voice Engine
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Try a{' '}
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Voice Preview
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Select any voice from our library and hear how stories would sound.
            Adjust emotion and stability to match the narrator&apos;s style.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card rounded-3xl border border-border/50 shadow-xl overflow-hidden">
            {/* Voice selection header */}
            <div className="bg-gradient-to-r from-amber-50 to-warm-50 px-6 py-5 border-b border-border/50">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    Voice Engine
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {loading
                      ? 'Loading voices...'
                      : `${voices.length} voices available`}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={fetchVoices}
                  disabled={loading}
                  className="border-amber-200"
                >
                  <RefreshCw className={`w-4 h-4 mr-1.5 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Voice selector */}
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Select Voice</Label>
                  <Select
                    value={selectedVoice}
                    onValueChange={setSelectedVoice}
                    disabled={loading}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={loading ? 'Loading...' : 'Choose a voice'} />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {filteredVoices.map((voice) => (
                        <SelectItem key={voice.id} value={voice.id}>
                          <span className="flex items-center gap-2">
                            <span>{voice.name}</span>
                            <span className="text-xs text-muted-foreground">
                              ({voice.gender}, {voice.accent})
                            </span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Category</Label>
                  <div className="flex gap-2">
                    {['all', 'premade', 'cloned', 'generated'].map((cat) => (
                      <Button
                        key={cat}
                        variant={categoryFilter === cat ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setCategoryFilter(cat)}
                        className={
                          categoryFilter === cat
                            ? 'bg-amber-500 text-white'
                            : 'text-xs'
                        }
                      >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Voice info card */}
              {currentVoiceObj && (
                <motion.div
                  key={selectedVoice}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-amber-50/50 rounded-xl p-4 border border-amber-100 mb-6"
                >
                  <div className="flex flex-wrap gap-2 mb-2">
                    <Badge variant="secondary" className="bg-white text-amber-700">
                      {currentVoiceObj.name}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {currentVoiceObj.gender}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {currentVoiceObj.accent}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {currentVoiceObj.category}
                    </Badge>
                    {currentVoiceObj.useCase && (
                      <Badge variant="outline" className="text-xs">
                        {currentVoiceObj.useCase}
                      </Badge>
                    )}
                  </div>
                  {currentVoiceObj.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {currentVoiceObj.description}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Voice settings */}
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-semibold">
                      Stability
                    </Label>
                    <span className="text-xs text-muted-foreground font-mono">
                      {stability}%
                    </span>
                  </div>
                  <Slider
                    value={[stability]}
                    onValueChange={(v) => setStability(v[0])}
                    max={100}
                    step={1}
                    className="[&_[role=slider]]:bg-amber-500"
                  />
                  <p className="text-xs text-muted-foreground">
                    Higher = more consistent. Lower = more expressive.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-semibold">
                      Clarity + Similarity
                    </Label>
                    <span className="text-xs text-muted-foreground font-mono">
                      {similarity}%
                    </span>
                  </div>
                  <Slider
                    value={[similarity]}
                    onValueChange={(v) => setSimilarity(v[0])}
                    max={100}
                    step={1}
                    className="[&_[role=slider]]:bg-amber-500"
                  />
                  <p className="text-xs text-muted-foreground">
                    Higher = closer to original voice. Lower = more varied.
                  </p>
                </div>
              </div>

              {/* Demo text selector */}
              <div className="mb-6">
                <Label className="text-sm font-semibold mb-3 block">
                  Sample Story Text
                </Label>
                <div className="space-y-2">
                  {DEMO_TEXTS.map((text, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedDemo(i)}
                      className={`w-full text-left p-3 rounded-xl border transition-all text-sm leading-relaxed ${
                        selectedDemo === i
                          ? 'border-amber-300 bg-amber-50 text-foreground'
                          : 'border-border/50 bg-muted/30 text-muted-foreground hover:border-amber-200'
                      }`}
                    >
                      <p className="line-clamp-2">{text}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate & Play */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={generateSpeech}
                  disabled={generating || !selectedVoice}
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25"
                >
                  {generating ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating Speech...
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-5 h-5 mr-2" />
                      Generate & Play
                    </>
                  )}
                </Button>

                {isPlaying && (
                  <Button
                    onClick={stopPlayback}
                    variant="outline"
                    size="lg"
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <VolumeX className="w-5 h-5 mr-2" />
                    Stop
                  </Button>
                )}
              </div>

              {/* Status */}
              {(generating || isPlaying) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4"
                >
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100">
                    {generating && (
                      <>
                        <Loader2 className="w-4 h-4 text-amber-600 animate-spin" />
                        <span className="text-sm text-amber-700">
                          Generating speech with {currentVoiceObj?.name || 'selected voice'}...
                        </span>
                      </>
                    )}
                    {isPlaying && !generating && (
                      <>
                        <Volume2 className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-700">
                          Playing audio...
                        </span>
                        {/* Mini wave */}
                        <div className="flex items-center gap-[2px] ml-2">
                          {[8, 16, 12, 20, 10, 18].map((h, i) => (
                            <motion.div
                              key={i}
                              className="w-[2px] rounded-full bg-green-500"
                              animate={{ height: `${h}px` }}
                              transition={{
                                duration: 0.5,
                                delay: i * 0.05,
                                repeat: Infinity,
                                repeatType: 'reverse',
                              }}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
