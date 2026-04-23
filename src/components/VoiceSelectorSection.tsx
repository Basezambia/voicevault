'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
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
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedDemo, setSelectedDemo] = useState(0)
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const currentAudioRef = useRef<HTMLAudioElement | null>(null)

  const fetchVoices = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/voices')
      if (!res.ok) throw new Error('Failed to fetch voices')
      const data = await res.json()
      const voiceList = data.voices || []
      setVoices(voiceList)
      if (voiceList.length > 0 && !selectedVoice) {
        const premade = voiceList.find((v: Voice) => v.category === 'premade')
        setSelectedVoice(premade?.id || voiceList[0].id)
      }
    } catch {
      toast.error('Failed to load voices')
    } finally {
      setLoading(false)
    }
  }, [selectedVoice])

  useEffect(() => {
    fetchVoices()
  }, [fetchVoices])

  const filteredVoices = voices.filter((v) => {
    if (categoryFilter !== 'all' && v.category !== categoryFilter) return false
    return true
  })

  const currentVoice = voices.find((v) => v.id === selectedVoice)

  const generateSpeech = async () => {
    if (!selectedVoice) {
      toast.error('Please select a voice first')
      return
    }

    if (currentAudioRef.current) {
      currentAudioRef.current.pause()
      currentAudioRef.current = null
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
        toast.error('Playback error')
        setIsPlaying(false)
      }

      currentAudioRef.current = audio
      await audio.play()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to generate speech')
    } finally {
      setGenerating(false)
    }
  }

  const stopPlayback = () => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause()
      currentAudioRef.current.currentTime = 0
      setIsPlaying(false)
    }
  }

  return (
    <section id="voice-engine" className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <Badge variant="secondary" className="mb-3 px-3 py-1 text-xs font-medium">
            <Mic className="w-3 h-3 mr-1.5" />
            Live Voice Engine
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Try a{' '}
            <span className="text-primary">Voice Preview</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground max-w-xl mx-auto">
            Select any voice and hear how family stories would sound. Adjust settings to match the narrator&apos;s style.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Voice Engine
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {loading ? 'Loading voices...' : `${voices.length} voices available`}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={fetchVoices} disabled={loading} className="text-xs h-7">
                <RefreshCw className={`w-3 h-3 mr-1 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Voice selector */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold">Select Voice</Label>
                <Select value={selectedVoice} onValueChange={setSelectedVoice} disabled={loading}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={loading ? 'Loading...' : 'Choose a voice'} />
                  </SelectTrigger>
                  <SelectContent className="max-h-56">
                    {filteredVoices.map((voice) => (
                      <SelectItem key={voice.id} value={voice.id}>
                        <span className="flex items-center gap-2 text-xs">
                          {voice.name}
                          <span className="text-muted-foreground">
                            ({voice.gender}, {voice.accent})
                          </span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Category filter */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold">Category</Label>
                <div className="flex gap-1.5">
                  {['all', 'premade', 'cloned', 'generated'].map((cat) => (
                    <Button
                      key={cat}
                      variant={categoryFilter === cat ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCategoryFilter(cat)}
                      className={categoryFilter === cat ? 'bg-primary text-primary-foreground text-xs h-7' : 'text-xs h-7'}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Voice info */}
              {currentVoice && (
                <motion.div
                  key={selectedVoice}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-secondary/50 rounded-lg p-3"
                >
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary" className="text-[10px]">{currentVoice.name}</Badge>
                    <Badge variant="outline" className="text-[10px]">{currentVoice.gender}</Badge>
                    <Badge variant="outline" className="text-[10px]">{currentVoice.accent}</Badge>
                    <Badge variant="outline" className="text-[10px]">{currentVoice.category}</Badge>
                  </div>
                </motion.div>
              )}

              {/* Sliders */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold">Stability</Label>
                    <span className="text-[10px] text-muted-foreground font-mono">{stability}%</span>
                  </div>
                  <Slider value={[stability]} onValueChange={(v) => setStability(v[0])} max={100} step={1} />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold">Similarity</Label>
                    <span className="text-[10px] text-muted-foreground font-mono">{similarity}%</span>
                  </div>
                  <Slider value={[similarity]} onValueChange={(v) => setSimilarity(v[0])} max={100} step={1} />
                </div>
              </div>

              {/* Demo text */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Sample Text</Label>
                <div className="space-y-1.5">
                  {DEMO_TEXTS.map((text, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedDemo(i)}
                      className={`w-full text-left p-2.5 rounded-lg border text-xs leading-relaxed transition-colors ${
                        selectedDemo === i
                          ? 'border-primary/30 bg-primary/5'
                          : 'border-border hover:border-primary/20'
                      }`}
                    >
                      <p className="line-clamp-2">{text}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Controls */}
              <div className="flex gap-2">
                <Button
                  onClick={generateSpeech}
                  disabled={generating || !selectedVoice}
                  className="flex-1 bg-primary text-primary-foreground h-10"
                >
                  {generating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 mr-2" />
                      Generate & Play
                    </>
                  )}
                </Button>
                {isPlaying && (
                  <Button onClick={stopPlayback} variant="outline" className="h-10">
                    <VolumeX className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* Status */}
              {isPlaying && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-primary/5 border border-primary/10"
                >
                  <Volume2 className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-primary">Playing audio...</span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
