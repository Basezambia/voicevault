'use client'

import { motion } from 'framer-motion'
import {
  Mic, Globe, Shield, Brain, Fingerprint, BookOpen, MessageCircle, Database,
} from 'lucide-react'

const features = [
  {
    icon: Mic,
    title: 'Voice Cloning',
    description: "Our advanced AI captures every nuance — tone, pacing, emotion, and accent. A 15-minute recording creates a clone so realistic, family members won't know the difference.",
  },
  {
    icon: Brain,
    title: 'AI Storytelling Agent',
    description: "Not sure what to record? Our AI agent guides your loved one through meaningful conversation prompts, asking about childhood memories, life lessons, and family traditions.",
  },
  {
    icon: BookOpen,
    title: 'RAG Knowledge Base',
    description: "Upload family photos, documents, letters, and recipes. The agent uses retrieval-augmented generation to weave these into rich, contextual stories.",
  },
  {
    icon: Globe,
    title: '31 Languages',
    description: "Preserve stories in any language — or translate them into others. Grandma tells her story in Mandarin, grandchildren hear it in English — in her voice.",
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description: "Voice data is encrypted end-to-end and stored in SOC 2 Type II certified infrastructure. Only authorized family members can access the archive.",
  },
  {
    icon: Fingerprint,
    title: 'Voice Authentication',
    description: "Optional biometric voice verification ensures that only the right people can access sensitive stories. Adds an extra layer of protection.",
  },
  {
    icon: MessageCircle,
    title: 'Interactive Conversations',
    description: "Children can have real-time conversations with their grandparents' preserved voice agent. Ask questions and receive responses that sound authentic.",
  },
  {
    icon: Database,
    title: 'Permanent Storage',
    description: "One-time fee, forever yours. Your voice archive is stored permanently with redundant backups. Unlike subscriptions, your memories are never held hostage.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-secondary/20" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold text-primary tracking-widest uppercase mb-2">
            Platform Features
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Built for{' '}
            <span className="text-primary">Families</span>, Not Corporations
          </h2>
          <p className="mt-3 text-base text-muted-foreground max-w-xl mx-auto">
            Every feature is designed around privacy, simplicity, and emotional connection.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group bg-card rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-sm font-bold mb-1.5">{feature.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
