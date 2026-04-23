'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play, Sparkles } from 'lucide-react'

function SoundWaveVisualizer() {
  const bars = [12, 22, 16, 28, 18, 24, 10, 20, 26, 14, 22, 8, 18, 24, 12]

  return (
    <div className="flex items-center justify-center gap-[2px] h-10">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="w-[2px] rounded-full bg-primary/60"
          initial={{ height: 3 }}
          animate={{ height: `${height}px` }}
          transition={{
            duration: 0.9,
            delay: i * 0.04,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-14">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-br from-warm-50 via-background to-background" />
      <div className="absolute top-32 right-20 w-80 h-80 bg-primary/[0.04] rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-warm-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" className="mb-5 px-3 py-1 text-xs font-medium">
                One-Time Premium Fee — Yours Forever
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.1]"
            >
              Preserve Their Voice.{' '}
              <span className="text-primary">
                Keep Their Stories
              </span>{' '}
              Alive.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Clone your family&apos;s voices and create a timeless archive of stories,
              memories, and wisdom. Grandchildren will hear their grandparents&apos;
              stories in their exact voice — even decades later.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Button size="lg" className="bg-primary text-primary-foreground text-sm px-6 h-11 shadow-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                Start Preserving Voices
              </Button>
              <Button variant="outline" size="lg" className="text-sm px-6 h-11">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 flex items-center gap-5 justify-center lg:justify-start text-xs text-muted-foreground"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                No subscription
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                5,000+ voices
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                31 languages
              </span>
            </motion.div>
          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg shadow-black/5">
              <img
                src="/hero-family.png"
                alt="Grandparent telling stories to grandchild"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 bg-card/95 backdrop-blur-xl rounded-xl p-3.5 shadow-lg border border-border float-animation"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-primary-foreground fill-primary-foreground ml-0.5" />
                </div>
                <div>
                  <p className="text-xs font-semibold">Grandma&apos;s Lullaby</p>
                  <p className="text-[10px] text-muted-foreground">Playing now...</p>
                </div>
              </div>
              <SoundWaveVisualizer />
            </motion.div>

            {/* Stat card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-card/95 backdrop-blur-xl rounded-xl p-3.5 shadow-lg border border-border float-animation"
              style={{ animationDelay: '1.2s' }}
            >
              <p className="text-xl font-bold text-primary">2,847</p>
              <p className="text-[10px] text-muted-foreground">Stories preserved</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
