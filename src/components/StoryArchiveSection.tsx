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
  isPlaying: boolean
  isLoading: boolean
}

const stories: Story[] = [
  {
    id: 1,
    title: 'How I Met Your Grandfather',
    narrator: 'Eleanor Mitchell',
    relation: 'Grandmother',
    duration: '12:34',
    category: 'Love Stories',
    description:
      'The story of a chance encounter at a New York train station in 1962 that led to 58 years of marriage.',
    narrationText:
      'It was a crisp autumn morning in October 1962. I was standing on the platform at Grand Central Station, waiting for the train to take me back to Boston. I had just finished my first week at my new job in the city, and I was feeling both exhausted and exhilarated. Then, quite suddenly, a tall man with kind eyes bumped right into me, scattering my papers everywhere. "Oh, I am so terribly sorry," he said, kneeling down to help gather them up. That was your grandfather. And from that moment on, I just knew.',
    isPlaying: false,
    isLoading: false,
  },
  {
    id: 2,
    title: 'The Secret Family Recipe',
    narrator: 'Robert Chen',
    relation: 'Grandfather',
    duration: '8:47',
    category: 'Traditions',
    description:
      "Great-grandmother's dumpling recipe passed down through four generations, told in Mandarin and English.",
    narrationText:
      'Every Sunday morning, my grandmother would wake up before dawn to make dumplings. She never wrote down the recipe. She said the secret was in the feel of the dough between your fingers. "Too much water and they fall apart," she would tell me. "Too little, and they are tough as stones." I watched her hands for years before I could make them myself. Now I pass this same secret to you, my grandchildren.',
    isPlaying: false,
    isLoading: false,
  },
  {
    id: 3,
    title: 'Christmas During the War',
    narrator: "James O'Brien",
    relation: 'Great-Grandfather',
    duration: '15:21',
    category: 'History',
    description:
      'A vivid retelling of celebrating Christmas in London during WWII — the blackout, the shelter, and unexpected joy.',
    narrationText:
      'Christmas 1943. London was dark. The blackout meant no lights on the streets, no decorations in shop windows. We were huddled in the underground shelter when my mother produced, as if by magic, a small pine branch she had found near the park. She hung three small candles on it and lit them. In that dim, damp shelter, surrounded by strangers who had become friends, we sang Silent Night. And for just a moment, the war felt very far away.',
    isPlaying: false,
    isLoading: false,
  },
  {
    id: 4,
    title: 'My First Day in America',
    narrator: 'Maria Santos',
    relation: 'Grandmother',
    duration: '10:08',
    category: 'Journeys',
    description:
      'Arriving at Ellis Island from the Philippines in 1978 with just $50 and a suitcase full of dreams.',
    narrationText:
      'When the ferry approached Ellis Island, I could see the Statue of Liberty in the distance. My heart was pounding so hard I thought everyone on that boat could hear it. I clutched my suitcase with both hands. Inside were all my belongings: two dresses, a photograph of my family, my grandmother rosary, and exactly fifty American dollars. I was twenty-two years old, I spoke very little English, and I was absolutely terrified. But I was also filled with something I can only describe as hope.',
    isPlaying: false,
    isLoading: false,
  },
  {
    id: 5,
    title: 'The Lullaby I Sang for You',
    narrator: 'Helen Park',
    relation: 'Grandmother',
    duration: '5:22',
    category: 'Lullabies',
    description:
      'The traditional Korean lullaby that Helen sang to all her children and grandchildren, now preserved forever.',
    narrationText:
      'This is the lullaby my own mother sang to me when I was a little girl in Seoul. I sang it to your mother when she was born, and to you when you were small. It translates roughly as: "Sleep, sleep, my little one. The moon is watching over you. The stars are singing softly. Tomorrow brings new adventures, but tonight, you are safe in my arms." Even now, when I hum these notes, I feel her presence beside me.',
    isPlaying: false,
    isLoading: false,
  },
  {
    id: 6,
    title: 'Building Our Family Home',
    narrator: 'William Mitchell',
    relation: 'Grandfather',
    duration: '11:55',
    category: 'Memories',
    description:
      'The summer of 1975 when William built the family lake house with his own hands — board by board.',
    narrationText:
      'Your grandmother and I bought this land for three thousand dollars. People thought we were crazy. "What do you need a lake house for?" they asked. But I had a vision. Every Saturday morning that summer, I drove out here with my tools and a thermos of coffee. I laid every floorboard myself. I hammered every nail. The porch overlooks the water because your grandmother loves watching the sunset. Every scratch on those floorboards tells a story of love and persistence.',
    isPlaying: false,
    isLoading: false,
  },
]

const categories = [
  'All Stories',
  'Love Stories',
  'Traditions',
  'History',
  'Journeys',
  'Lullabies',
  'Memories',
]

function SoundWaveMini() {
  return (
    <div className="flex items-center gap-[2px] h-6">
      {[8, 16, 12, 20, 10, 18, 14, 22, 8, 16, 20, 12].map((h, i) => (
        <motion.div
          key={i}
          className="w-[2px] rounded-full bg-amber-400"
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

// Default voices for each narrator to make it sound authentic
const NARRATOR_VOICES: Record<string, string> = {
  'Eleanor Mitchell': 'Rachel',
  'Robert Chen': 'Adam',
  "James O'Brien": 'Charlie',
  'Maria Santos': 'Charlotte',
  'Helen Park': 'Matilda',
  'William Mitchell': 'Antoni',
}

export function StoryArchiveSection() {
  const [activeCategory, setActiveCategory] = useState('All Stories')
  const [storyList, setStoryList] = useState(stories)
  const [playingId, setPlayingId] = useState<number | null>(null)
  const [loadingId, setLoadingId] = useState<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const generateAndPlay = useCallback(
    async (story: Story) => {
      // Stop any current playback
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }

      // If same story is playing, just stop
      if (playingId === story.id) {
        setPlayingId(null)
        setStoryList((prev) =>
          prev.map((s) => ({ ...s, isPlaying: false }))
        )
        return
      }

      setLoadingId(story.id)
      setStoryList((prev) =>
        prev.map((s) => ({ ...s, isLoading: s.id === story.id }))
      )

      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: story.narrationText,
            voiceId: NARRATOR_VOICES[story.narrator] || 'Rachel',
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
          setPlayingId(story.id)
          setStoryList((prev) =>
            prev.map((s) =>
              s.id === story.id
                ? { ...s, isPlaying: true, isLoading: false }
                : { ...s, isPlaying: false }
            )
          )
        }

        audio.onended = () => {
          setPlayingId(null)
          setStoryList((prev) =>
            prev.map((s) => ({ ...s, isPlaying: false }))
          )
          URL.revokeObjectURL(audioUrl)
        }

        audio.onerror = () => {
          toast.error('Playback error. Please try again.')
          setPlayingId(null)
          setLoadingId(null)
          setStoryList((prev) =>
            prev.map((s) => ({ ...s, isPlaying: false, isLoading: false }))
          )
        }

        audioRef.current = audio
        await audio.play()
        toast.success(`Now playing: ${story.title}`)
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : 'Failed to generate speech'
        )
        setLoadingId(null)
        setStoryList((prev) =>
          prev.map((s) => ({ ...s, isLoading: false }))
        )
      }
    },
    [playingId]
  )

  const stopPlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setPlayingId(null)
    setLoadingId(null)
    setStoryList((prev) =>
      prev.map((s) => ({ ...s, isPlaying: false, isLoading: false }))
    )
  }, [])

  const filteredStories =
    activeCategory === 'All Stories'
      ? storyList
      : storyList.filter((s) => s.category === activeCategory)

  return (
    <section id="stories" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <BookOpen className="w-3.5 h-3.5 mr-1.5" />
            Family Storytelling Archive
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Stories That{' '}
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Outlast Time
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Click play on any story to hear it narrated in real-time by our AI
            voice engine. Each narrator has a unique voice that brings their
            story to life.
          </p>
        </motion.div>

        {/* Now playing bar */}
        {playingId !== null && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-4 shadow-lg shadow-amber-500/20"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <SoundWaveMini />
                </div>
                <div className="text-white">
                  <p className="text-sm font-semibold">
                    {storyList.find((s) => s.id === playingId)?.title}
                  </p>
                  <p className="text-xs text-amber-100">
                    Narrated by{' '}
                    {storyList.find((s) => s.id === playingId)?.narrator}
                  </p>
                </div>
              </div>
              <Button
                onClick={stopPlayback}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <VolumeX className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/20'
                  : 'border-border hover:border-amber-300 hover:bg-amber-50'
              }
            >
              {cat}
            </Button>
          ))}
        </motion.div>

        {/* Story Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group bg-card rounded-2xl border overflow-hidden transition-all duration-300 ${
                story.isPlaying
                  ? 'border-amber-400 shadow-lg shadow-amber-500/15'
                  : 'border-border/50 hover:shadow-lg hover:border-amber-200/50'
              }`}
            >
              {/* Visual header */}
              <div className="relative h-32 bg-gradient-to-br from-amber-100 via-amber-50 to-warm-100 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <Volume2 className="w-full h-full text-amber-400" />
                </div>
                {story.isLoading ? (
                  <div className="relative flex flex-col items-center gap-2">
                    <Loader2 className="w-8 h-8 text-amber-600 animate-spin" />
                    <span className="text-xs font-medium text-amber-600 bg-white/80 backdrop-blur px-3 py-1 rounded-full">
                      Generating voice...
                    </span>
                  </div>
                ) : story.isPlaying ? (
                  <div className="relative flex flex-col items-center gap-2">
                    <SoundWaveMini />
                    <span className="text-xs font-medium text-amber-600 bg-white/80 backdrop-blur px-3 py-1 rounded-full">
                      Now Playing
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => generateAndPlay(story)}
                    className="relative w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform duration-300"
                  >
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  </button>
                )}

                {/* Category badge */}
                <Badge
                  className="absolute top-3 right-3 bg-white/90 backdrop-blur text-amber-700 text-xs border-0"
                  variant="secondary"
                >
                  {story.category}
                </Badge>

                {/* AI badge */}
                <Badge className="absolute top-3 left-3 bg-amber-500/90 backdrop-blur text-white text-xs border-0">
                  AI Narrated
                </Badge>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-amber-300 flex items-center justify-center">
                    <span className="text-xs font-bold text-amber-700">
                      {story.narrator.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {story.narrator}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {story.relation}
                    </p>
                  </div>
                </div>

                <h3 className="text-base font-bold text-foreground mt-3 leading-snug">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {story.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {story.duration}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={story.isLoading}
                    className="text-amber-600 hover:text-amber-700 hover:bg-amber-50 text-xs"
                    onClick={() => {
                      if (story.isPlaying) {
                        stopPlayback()
                      } else {
                        generateAndPlay(story)
                      }
                    }}
                  >
                    {story.isLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" />
                        Loading
                      </>
                    ) : story.isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 mr-1" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 mr-1" />
                        Listen
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: BookOpen, value: '2,847', label: 'Stories Preserved' },
            { icon: Users, value: '482', label: 'Families Served' },
            { icon: Heart, value: '15,000+', label: 'Voices Cloned' },
            { icon: Clock, value: '24/7', label: 'Always Available' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4">
              <stat.icon className="w-6 h-6 text-amber-500 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-bold text-foreground">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
