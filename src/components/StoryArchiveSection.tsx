'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Play,
  Pause,
  Heart,
  Clock,
  Users,
  BookOpen,
  ChevronRight,
  Volume2,
} from 'lucide-react'

interface Story {
  id: number
  title: string
  narrator: string
  relation: string
  duration: string
  category: string
  description: string
  isPlaying: boolean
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
    isPlaying: false,
  },
  {
    id: 2,
    title: 'The Secret Family Recipe',
    narrator: 'Robert Chen',
    relation: 'Grandfather',
    duration: '8:47',
    category: 'Traditions',
    description:
      'Great-grandmother\'s dumpling recipe passed down through four generations, told in Mandarin and English.',
    isPlaying: false,
  },
  {
    id: 3,
    title: 'Christmas During the War',
    narrator: 'James O\'Brien',
    relation: 'Great-Grandfather',
    duration: '15:21',
    category: 'History',
    description:
      'A vivid retelling of celebrating Christmas in London during WWII — the blackout, the shelter, and unexpected joy.',
    isPlaying: false,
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
    isPlaying: false,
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
    isPlaying: false,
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
    isPlaying: false,
  },
]

const categories = ['All Stories', 'Love Stories', 'Traditions', 'History', 'Journeys', 'Lullabies', 'Memories']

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

export function StoryArchiveSection() {
  const [activeCategory, setActiveCategory] = useState('All Stories')
  const [storyList, setStoryList] = useState(stories)

  const togglePlay = (id: number) => {
    setStoryList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isPlaying: !s.isPlaying } : { ...s, isPlaying: false }))
    )
  }

  const filteredStories = activeCategory === 'All Stories' 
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
            Every family has stories worth preserving. Hear them told in the
            voices of the people who lived them — with all the warmth, emotion,
            and character that made them special.
          </p>
        </motion.div>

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
              className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-lg hover:border-amber-200/50 transition-all duration-300"
            >
              {/* Visual header */}
              <div className="relative h-32 bg-gradient-to-br from-amber-100 via-amber-50 to-warm-100 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <Volume2 className="w-full h-full text-amber-400" />
                </div>
                {story.isPlaying ? (
                  <div className="relative flex flex-col items-center gap-2">
                    <SoundWaveMini />
                    <span className="text-xs font-medium text-amber-600 bg-white/80 backdrop-blur px-3 py-1 rounded-full">
                      Now Playing
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => togglePlay(story.id)}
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
                    className="text-amber-600 hover:text-amber-700 hover:bg-amber-50 text-xs"
                    onClick={() => togglePlay(story.id)}
                  >
                    {story.isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 mr-1" />
                        Pause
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
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
