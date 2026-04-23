'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Mic,
  Pause,
  Square,
  RotateCcw,
  Check,
  Volume2,
} from 'lucide-react'

const prompts = [
  "Tell me about the day you first met Grandpa...",
  "What was your favorite childhood memory?",
  "What's the story behind your family recipe?",
  "What advice would you give to your grandchildren?",
  "Tell me about the proudest moment of your life...",
]

const stages = [
  { id: 'idle', label: 'Ready to Record', icon: Mic },
  { id: 'recording', label: 'Recording...', icon: Volume2 },
  { id: 'paused', label: 'Paused', icon: Pause },
  { id: 'done', label: 'Recording Complete', icon: Check },
]

export function RecordingDemoSection() {
  const [stage, setStage] = useState<'idle' | 'recording' | 'paused' | 'done'>('idle')
  const [currentPrompt, setCurrentPrompt] = useState(0)
  const [recordTime, setRecordTime] = useState(0)

  const handleStart = () => {
    setStage('recording')
    setRecordTime(0)
  }

  const handlePause = () => setStage('paused')
  const handleResume = () => setStage('recording')
  const handleStop = () => setStage('done')
  const handleReset = () => {
    setStage('idle')
    setRecordTime(0)
    setCurrentPrompt(0)
  }

  const nextPrompt = () => {
    setCurrentPrompt((prev) => (prev + 1) % prompts.length)
  }

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-amber-600 tracking-widest uppercase mb-3">
            Interactive Demo
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Record in{' '}
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Three Easy Steps
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-guided recording experience makes it easy for anyone — even
            non-tech-savvy family members — to record their stories with confidence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-card rounded-3xl border border-border/50 shadow-xl overflow-hidden">
            {/* Stage indicator */}
            <div className="bg-gradient-to-r from-amber-50 to-warm-50 px-6 py-4 border-b border-border/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {stages.map((s) => (
                    <div
                      key={s.id}
                      className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                        stage === s.id
                          ? 'text-amber-700'
                          : 'text-muted-foreground/50'
                      }`}
                    >
                      <s.icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{s.label}</span>
                    </div>
                  ))}
                </div>
                <Badge
                  variant="secondary"
                  className={`text-xs ${
                    stage === 'recording'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {stage === 'recording' ? 'LIVE' : stage === 'done' ? 'SAVED' : 'READY'}
                </Badge>
              </div>
            </div>

            {/* Prompt area */}
            <div className="p-8 text-center">
              <div className="mb-6">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                  AI Story Prompt
                </p>
                <div className="bg-amber-50 rounded-xl px-6 py-4 border border-amber-100">
                  <p className="text-lg text-foreground italic">
                    &ldquo;{prompts[currentPrompt]}&rdquo;
                  </p>
                </div>
                {stage === 'recording' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={nextPrompt}
                    className="mt-3 text-amber-600 text-xs"
                  >
                    Next prompt →
                  </Button>
                )}
              </div>

              {/* Recording visualization */}
              <div className="flex items-center justify-center gap-[3px] h-16 mb-8">
                {Array.from({ length: 24 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-[3px] rounded-full bg-gradient-to-t from-amber-500 to-amber-300"
                    animate={
                      stage === 'recording'
                        ? {
                            height: [
                              '8px',
                              `${Math.random() * 48 + 8}px`,
                              '8px',
                            ],
                          }
                        : stage === 'paused'
                        ? { height: '4px' }
                        : { height: '4px' }
                    }
                    transition={
                      stage === 'recording'
                        ? {
                            duration: 0.8 + Math.random() * 0.4,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease: 'easeInOut',
                            delay: i * 0.03,
                          }
                        : { duration: 0.3 }
                    }
                  />
                ))}
              </div>

              {/* Timer */}
              {stage === 'recording' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-red-500 font-mono mb-6"
                >
                  REC 00:{String(recordTime).padStart(2, '0')}
                </motion.p>
              )}

              {stage === 'done' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6"
                >
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 rounded-full px-4 py-2 text-sm font-medium">
                    <Check className="w-4 h-4" />
                    Voice sample saved successfully!
                  </div>
                </motion.div>
              )}

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                {stage === 'idle' && (
                  <Button
                    onClick={handleStart}
                    size="lg"
                    className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg shadow-red-500/25 h-14 w-14 rounded-full p-0"
                  >
                    <Mic className="w-6 h-6" />
                  </Button>
                )}

                {stage === 'recording' && (
                  <>
                    <Button
                      onClick={handlePause}
                      size="lg"
                      variant="outline"
                      className="h-14 w-14 rounded-full p-0 border-amber-200"
                    >
                      <Pause className="w-6 h-6" />
                    </Button>
                    <Button
                      onClick={handleStop}
                      size="lg"
                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg shadow-red-500/25 h-14 w-14 rounded-full p-0"
                    >
                      <Square className="w-5 h-5" />
                    </Button>
                  </>
                )}

                {stage === 'paused' && (
                  <>
                    <Button
                      onClick={handleResume}
                      size="lg"
                      className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 h-14 px-6"
                    >
                      <Mic className="w-5 h-5 mr-2" />
                      Resume
                    </Button>
                    <Button
                      onClick={handleStop}
                      size="lg"
                      variant="outline"
                      className="h-14 w-14 rounded-full p-0 border-red-200"
                    >
                      <Square className="w-5 h-5 text-red-500" />
                    </Button>
                  </>
                )}

                {stage === 'done' && (
                  <>
                    <Button
                      onClick={handleReset}
                      size="lg"
                      variant="outline"
                      className="h-12 px-6 border-amber-200"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Record Again
                    </Button>
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 h-12 px-6"
                    >
                      Save & Continue
                    </Button>
                  </>
                )}
              </div>

              {stage === 'idle' && (
                <p className="text-xs text-muted-foreground mt-4">
                  Click the microphone to begin your guided recording session
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
