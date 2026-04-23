'use client'

import { motion } from 'framer-motion'
import { Mic, BookOpen, Heart } from 'lucide-react'

const steps = [
  {
    icon: Mic,
    number: '01',
    title: 'Record Their Voice',
    description:
      'Guide your loved one through a simple 15-minute recording session. They speak naturally — telling stories, sharing memories, or just chatting. Our AI captures every nuance of their unique voice.',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'Build the Story Archive',
    description:
      'Use our guided story prompts or record freely. Upload photos, documents, and family recipes. Our RAG-powered knowledge base organizes everything so stories are easy to find and replay.',
  },
  {
    icon: Heart,
    number: '03',
    title: 'Share for Generations',
    description:
      "Family members can listen to any story in the original voice — anytime, anywhere. Children can hear bedtime stories from grandma, even when she's not there. The archive grows with your family.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold text-primary tracking-widest uppercase mb-2">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Three Steps to{' '}
            <span className="text-primary">Eternal Memories</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground max-w-xl mx-auto">
            From a simple recording to a lifetime of stories. Our AI handles the
            magic so you can focus on what matters.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[calc(100%-20%)] h-px bg-border" />
              )}

              <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>

                <span className="text-xs font-bold text-primary/50 tracking-widest">
                  STEP {step.number}
                </span>

                <h3 className="mt-1.5 text-lg font-bold">{step.title}</h3>

                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
