'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Mic, Pause, Square, RotateCcw, Check, Volume2 } from 'lucide-react'

const prompts = [
  "Tell me about the day you first met Grandpa...",
  "What was your favorite childhood memory?",
  "What's the story behind your family recipe?",
  "What advice would you give to your grandchildren?",
  "Tell me about the proudest moment of your life...",
]

export function RecordingDemoSection() {
  const [stage, setStage] = useState<'idle' | 'recording' | 'paused' | 'done'>('idle')
  const [currentPrompt, setCurrentPrompt] = useState(0)

  const handleStart = () => setStage('recording')
  const handlePause = () => setStage('paused')
  const handleResume = () => setStage('recording')
  const handleStop = () => setStage('done')
  const handleReset = () => {
    setStage('idle')
    setCurrentPrompt(0)
  }
  const nextPrompt = () => setCurrentPrompt((prev) => (prev + 1) % prompts.length)

  return (
    <section className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-semibold text-primary tracking-widest uppercase mb-2">
            Interactive Demo
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Record in{' '}
            <span className="text-primary">Three Easy Steps</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground max-w-xl mx-auto">
            Our AI-guided recording experience makes it easy for anyone to record their stories with confidence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-xl mx-auto"
        >
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            {/* Stage indicator */}
            <div className="px-5 py-3.5 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[10px] font-medium text-muted-foreground">
                  <span className={stage === 'idle' ? 'text-primary font-semibold' : ''}>Ready</span>
                  <span className="text-border">—</span>
                  <span className={stage === 'recording' ? 'text-red-500 font-semibold' : ''}>Recording</span>
                  <span className="text-border">—</span>
                  <span className={stage === 'done' ? 'text-emerald-600 font-semibold' : ''}>Saved</span>
                </div>
                <Badge
                  variant="secondary"
                  className={`text-[10px] h-5 ${
                    stage === 'recording'
                      ? 'bg-red-50 text-red-600'
                      : stage === 'done'
                      ? 'bg-emerald-50 text-emerald-600'
                      : ''
                  }`}
                >
                  {stage === 'recording' ? 'LIVE' : stage === 'done' ? 'SAVED' : 'READY'}
                </Badge>
              </div>
            </div>

            <div className="p-6 sm:p-8 text-center">
              {/* Prompt */}
              <div className="mb-5">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1.5">
                  AI Story Prompt
                </p>
                <div className="bg-secondary/50 rounded-xl px-5 py-3 border border-border">
                  <p className="text-sm italic">&ldquo;{prompts[currentPrompt]}&rdquo;</p>
                </div>
                {stage === 'recording' && (
                  <Button variant="ghost" size="sm" onClick={nextPrompt} className="mt-2 text-primary text-xs h-6">
                    Next prompt &rarr;
                  </Button>
                )}
              </div>

              {/* Waveform */}
              <div className="flex items-center justify-center gap-[2px] h-12 mb-6">
                {Array.from({ length: 24 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-[2px] rounded-full bg-primary/40"
                    animate={
                      stage === 'recording'
                        ? { height: ['4px', `${Math.random() * 40 + 6}px`, '4px'] }
                        : { height: '3px' }
                    }
                    transition={
                      stage === 'recording'
                        ? {
                            duration: 0.7 + Math.random() * 0.3,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease: 'easeInOut',
                            delay: i * 0.02,
                          }
                        : { duration: 0.2 }
                    }
                  />
                ))}
              </div>

              {/* Done message */}
              {stage === 'done' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-5"
                >
                  <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 rounded-full px-3 py-1.5 text-xs font-medium">
                    <Check className="w-3.5 h-3.5" />
                    Voice sample saved successfully!
                  </div>
                </motion.div>
              )}

              {/* Controls */}
              <div className="flex items-center justify-center gap-3">
                {stage === 'idle' && (
                  <Button
                    onClick={handleStart}
                    size="lg"
                    className="bg-primary text-primary-foreground h-12 w-12 rounded-full p-0 shadow-sm"
                  >
                    <Mic className="w-5 h-5" />
                  </Button>
                )}

                {stage === 'recording' && (
                  <>
                    <Button onClick={handlePause} variant="outline" size="lg" className="h-12 w-12 rounded-full p-0">
                      <Pause className="w-5 h-5" />
                    </Button>
                    <Button
                      onClick={handleStop}
                      size="lg"
                      className="bg-red-500 text-white h-12 w-12 rounded-full p-0 shadow-sm"
                    >
                      <Square className="w-4 h-4" />
                    </Button>
                  </>
                )}

                {stage === 'paused' && (
                  <>
                    <Button onClick={handleResume} size="lg" className="bg-primary text-primary-foreground h-11 px-5">
                      <Mic className="w-4 h-4 mr-1.5" />
                      Resume
                    </Button>
                    <Button onClick={handleStop} variant="outline" size="lg" className="h-12 w-12 rounded-full p-0 border-red-200">
                      <Square className="w-4 h-4 text-red-500" />
                    </Button>
                  </>
                )}

                {stage === 'done' && (
                  <>
                    <Button onClick={handleReset} variant="outline" className="h-10 px-4 text-sm">
                      <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                      Record Again
                    </Button>
                    <Button className="bg-primary text-primary-foreground h-10 px-4 text-sm">
                      Save & Continue
                    </Button>
                  </>
                )}
              </div>

              {stage === 'idle' && (
                <p className="text-[10px] text-muted-foreground mt-3">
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
