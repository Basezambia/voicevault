'use client'

import { motion } from 'framer-motion'
import {
  Mic,
  BookOpen,
  Heart,
} from 'lucide-react'

const steps = [
  {
    icon: Mic,
    number: '01',
    title: 'Record Their Voice',
    description:
      'Guide your loved one through a simple 15-minute recording session. They speak naturally — telling stories, sharing memories, or just chatting. Our AI captures every nuance of their unique voice.',
    color: 'from-amber-400 to-amber-500',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'Build the Story Archive',
    description:
      'Use our guided story prompts or record freely. Upload photos, documents, and family recipes. Our RAG-powered knowledge base organizes everything so stories are easy to find and replay.',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Heart,
    number: '03',
    title: 'Share for Generations',
    description:
      'Family members can listen to any story in the original voice — anytime, anywhere. Children can hear bedtime stories from grandma, even when she\'s not there. The archive grows with your family.',
    color: 'from-amber-600 to-amber-700',
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-sm font-semibold text-amber-600 tracking-widest uppercase mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Three Steps to{' '}
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Eternal Memories
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From a simple recording to a lifetime of stories. Our AI handles the
            magic so you can focus on what matters — capturing moments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[calc(100%-20%)] h-[2px] bg-gradient-to-r from-amber-300/50 to-amber-200/20" />
              )}

              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-lg hover:border-amber-200/50 transition-all duration-300 h-full">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                <span className="text-sm font-bold text-amber-500/60 tracking-widest">
                  STEP {step.number}
                </span>

                <h3 className="mt-2 text-xl font-bold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-3 text-muted-foreground leading-relaxed">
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
