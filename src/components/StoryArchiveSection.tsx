'use client'

import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  Play,
  Pause,
  VolumeX,
  Heart,
  Clock,
  Users,
  BookOpen,
  Volume2,
  Loader2,
} from 'lucide-react'

interface Story {
  id: number
  title: string
  narrator: string
  relation: string
  duration: string
  category: string
  description: string
  narrationText: string
  voiceId: string
}

const stories: Story[] = [
  {
    id: 1,
    title: 'How I Met Your Grandfather',
    narrator: 'Eleanor Mitchell',
    relation: 'Grandmother',
    duration: '0:45',
    category: 'Love Stories',
    description:
      'A chance encounter at a New York train station in 1962 that led to 58 years of marriage.',
    narrationText:
      'It was a crisp autumn morning in October 1962. I was standing on the platform at Grand Central Station, waiting for the train to Boston. Then a tall man with kind eyes bumped right into me, scattering my papers everywhere. "I am so terribly sorry," he said, kneeling to help. That was your grandfather. And from that moment on, I just knew.',
    voiceId: 'EXAVITQu4vr4xnSDxMaL',
  },
  {
    id: 2,
    title: 'The Secret Family Recipe',
    narrator: 'Robert Chen',
    relation: 'Grandfather',
    duration: '0:40',
    category: 'Traditions',
    description:
      "Great-grandmother's dumpling recipe passed down through four generations.",
    narrationText:
      'Every Sunday morning, my grandmother would wake before dawn to make dumplings. She never wrote the recipe down. She said the secret was in the feel of the dough between your fingers. Too much water and they fall apart. Too little, and they are tough as stones. I watched her hands for years before I could make them myself.',
    voiceId: 'pNInz6obpgDQGcFmaJgB',
  },
  {
    id: 3,
    title: 'Christmas During the War',
    narrator: "James O'Brien",
    relation: 'Great-Grandfather',
    duration: '0:50',
    category: 'History',
    description:
      'Celebrating Christmas in London during WWII — the blackout, the shelter, and unexpected joy.',
    narrationText:
      'Christmas 1943. London was dark. The blackout meant no lights on the streets. We were huddled in the underground shelter when my mother produced a small pine branch. She hung three candles on it and lit them. In that dim shelter, we sang Silent Night. And for just a moment, the war felt very far away.',
    voiceId: 'JBFqnCBsd6RMkjVDRZzb',
  },
  {
    id: 4,
    title: 'My First Day in America',
    narrator: 'Maria Santos',
    relation: 'Grandmother',
    duration: '0:45',
    category: 'Journeys',
    description:
      'Arriving at Ellis Island from the Philippines in 1978 with just $50 and a suitcase full of dreams.',
    narrationText:
      "When the ferry approached, I could see the Statue of Liberty in the distance. My heart was pounding. I clutched my suitcase. Inside were all my belongings: two dresses, a photograph, my grandmother's rosary, and exactly fifty American dollars. I was twenty-two, spoke little English, and was absolutely terrified. But I was also filled with hope.",
    voiceId: 'cgSgspJ2msm6clMCkdW9',
  },
  {
    id: 5,
    title: 'The Lullaby I Sang for You',
    narrator: 'Helen Park',
    relation: 'Grandmother',
    duration: '0:38',
    category: 'Lullabies',
    description:
      'The traditional Korean lullaby that Helen sang to all her children and grandchildren.',
    narrationText:
      "This is the lullaby my own mother sang to me when I was a little girl in Seoul. I sang it to your mother when she was born, and to you when you were small. It translates roughly as: Sleep, sleep, my little one. The moon is watching over you. Tomorrow brings new adventures, but tonight, you are safe in my arms.",
    voiceId: 'XrExE9yKIg1WjnnlVkGX',
  },
  {
    id: 6,
    title: 'Building Our Family Home',
    narrator: 'William Mitchell',
    relation: 'Grandfather',
    duration: '0:42',
    category: 'Memories',
    description:
      'The summer of 1975 when William built the family lake house with his own hands.',
    narrationText:
      "Your grandmother and I bought this land for three thousand dollars. Every Saturday that summer, I drove out with my tools and a thermos of coffee. I laid every floorboard myself. The porch overlooks the water because your grandmother loves watching the sunset. Every scratch on those boards tells a story of love and persistence.",
    voiceId: 'IKne3meq5aSn9XLyUdCD',
  },
]

const categories = ['All Stories', 'Love Stories', 'Traditions', 'History', 'Journeys', 'Lullabies', 'Memories']

function SoundWaveMini() {
  return (
    <div className="flex items-center gap-[2px] h-5">
      {[8, 14, 10, 18, 8, 16, 12, 18, 8, 14, 16, 10].map((h, i) => (
        <motion.div
          key={i}
          className="w-[2px] rounded-full bg-primary/50"
          animate={{ height: `${h}px` }}
          transition={{
            duration: 0.6,
            delay: i * 0.04,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      ))}
    </div>
  )
}

export function StoryArchiveSection() {
  const [activeCategory, setActiveCategory] = useState('All Stories')
  const [playingId, setPlayingId] = useState<number | null>(null)
  const [loadingId, setLoadingId] = useState<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const generateAndPlay = useCallback(async (story: Story) => {
    // If same story is playing, stop it
    if (playingId === story.id) {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      setPlayingId(null)
      return
    }

    // Stop any current playback first
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
      setPlayingId(null)
    }

    setLoadingId(story.id)

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: story.narrationText,
          voiceId: story.voiceId,
          modelId: 'eleven_multilingual_v2',
          stability: 0.6,
          similarityBoost: 0.7,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to generate speech')
      }

      const audioBlob = await res.blob()
      const audioUrl = URL.createObjectURL(audioBlob)
      const audio = new Audio(audioUrl)

      audio.onplay = () => {
        setLoadingId(null)
        setPlayingId(story.id)
      }

      audio.onended = () => {
        setPlayingId(null)
        URL.revokeObjectURL(audioUrl)
      }

      audio.onerror = () => {
        toast.error('Playback error')
        setPlayingId(null)
        setLoadingId(null)
      }

      audioRef.current = audio
      await audio.play()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to generate speech')
      setLoadingId(null)
    }
  }, [playingId])

  const stopPlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setPlayingId(null)
    setLoadingId(null)
  }, [])

  const filteredStories =
    activeCategory === 'All Stories'
      ? stories
      : stories.filter((s) => s.category === activeCategory)

  return (
    <section id="stories" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-secondary/30" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <Badge variant="secondary" className="mb-3 px-3 py-1 text-xs font-medium">
            <BookOpen className="w-3 h-3 mr-1.5" />
            Family Storytelling Archive
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Stories That{' '}
            <span className="text-primary">Outlast Time</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground max-w-xl mx-auto">
            Click play on any story to hear it narrated in real-time by our AI voice engine.
          </p>
        </motion.div>

        {/* Now playing bar */}
        {playingId !== null && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-card rounded-xl p-3.5 shadow-md border border-border"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <SoundWaveMini />
                <div>
                  <p className="text-sm font-semibold">
                    {stories.find((s) => s.id === playingId)?.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {stories.find((s) => s.id === playingId)?.narrator}
                  </p>
                </div>
              </div>
              <Button onClick={stopPlayback} variant="ghost" size="sm" className="text-muted-foreground h-8 w-8 p-0">
                <VolumeX className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Category filters */}
        <div className="flex flex-wrap gap-1.5 justify-center mb-8">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-xs h-8'
              }
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Story Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStories.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`group bg-card rounded-2xl border overflow-hidden transition-all duration-200 ${
                story.id === playingId
                  ? 'border-primary/40 shadow-md'
                  : 'border-border hover:shadow-md'
              }`}
            >
              {/* Header */}
              <div className="relative h-28 bg-secondary flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <Volume2 className="w-full h-full text-primary" />
                </div>

                {loadingId === story.id ? (
                  <div className="relative flex flex-col items-center gap-2">
                    <Loader2 className="w-7 h-7 text-primary/70 animate-spin" />
                    <span className="text-[10px] font-medium text-primary/70 bg-card/80 px-2.5 py-0.5 rounded-full">
                      Generating...
                    </span>
                  </div>
                ) : story.id === playingId ? (
                  <div className="relative flex flex-col items-center gap-1.5">
                    <SoundWaveMini />
                    <span className="text-[10px] font-medium text-primary bg-card/80 px-2.5 py-0.5 rounded-full">
                      Playing
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => generateAndPlay(story)}
                    className="relative w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-md group-hover:scale-105 transition-transform"
                  >
                    <Play className="w-5 h-5 text-primary-foreground fill-primary-foreground ml-0.5" />
                  </button>
                )}

                <Badge className="absolute top-2.5 right-2.5 bg-card/90 text-primary text-[10px] border-0" variant="secondary">
                  {story.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-primary">
                      {story.narrator.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold">{story.narrator}</p>
                    <p className="text-[10px] text-muted-foreground">{story.relation}</p>
                  </div>
                </div>

                <h3 className="text-sm font-bold leading-snug">{story.title}</h3>
                <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {story.description}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {story.duration}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={loadingId === story.id}
                    className="text-primary hover:text-primary/80 hover:bg-primary/5 text-xs h-7 px-2"
                    onClick={() =>
                      story.id === playingId ? stopPlayback() : generateAndPlay(story)
                    }
                  >
                    {loadingId === story.id ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : story.id === playingId ? (
                      <Pause className="w-3 h-3 mr-1" /> && <span>Stop</span>
                    ) : (
                      <>
                        <Play className="w-3 h-3 mr-1" />
                        Listen
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: BookOpen, value: '2,847', label: 'Stories Preserved' },
            { icon: Users, value: '482', label: 'Families Served' },
            { icon: Heart, value: '15,000+', label: 'Voices Cloned' },
            { icon: Clock, value: '24/7', label: 'Always Available' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-3">
              <stat.icon className="w-5 h-5 text-primary/60 mx-auto mb-1.5" />
              <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
