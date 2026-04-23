'use client'

import { motion } from 'framer-motion'
import {
  Mic,
  Globe,
  Shield,
  Brain,
  Fingerprint,
  BookOpen,
  MessageCircle,
  Database,
} from 'lucide-react'

const features = [
  {
    icon: Mic,
    title: 'Voice Cloning',
    description:
      'Our advanced AI captures every nuance — tone, pacing, emotion, and accent. A 15-minute recording creates a voice clone so realistic, family members won\'t know the difference.',
    gradient: 'from-amber-400 to-orange-400',
  },
  {
    icon: Brain,
    title: 'AI Storytelling Agent',
    description:
      'Not sure what to record? Our AI agent guides your loved one through meaningful conversation prompts, asking about childhood memories, life lessons, and family traditions.',
    gradient: 'from-amber-500 to-amber-600',
  },
  {
    icon: BookOpen,
    title: 'RAG Knowledge Base',
    description:
      'Upload family photos, documents, letters, and recipes. The agent uses retrieval-augmented generation to weave these artifacts into rich, contextual stories when narrating.',
    gradient: 'from-amber-600 to-amber-700',
  },
  {
    icon: Globe,
    title: '31 Languages',
    description:
      'Preserve stories in any language — or translate them into others. Grandma can tell her story in Mandarin, and grandchildren can hear it narrated back in English — in her voice.',
    gradient: 'from-orange-400 to-amber-400',
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description:
      'Voice data is encrypted end-to-end and stored in SOC 2 Type II certified infrastructure. Only authorized family members can access the archive through custom authentication.',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: Fingerprint,
    title: 'Voice Authentication',
    description:
      'Optional biometric voice verification ensures that only the right people can access sensitive stories. Adds an extra layer of protection to private family memories.',
    gradient: 'from-amber-400 to-amber-500',
  },
  {
    icon: MessageCircle,
    title: 'Interactive Conversations',
    description:
      'Children can have real-time conversations with their grandparents\' preserved voice agent. Ask questions, hear stories, and receive responses that sound authentic and personal.',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    icon: Database,
    title: 'Permanent Storage',
    description:
      'One-time fee, forever yours. Your voice archive is stored permanently with redundant backups. Unlike subscription services, your memories are never held hostage.',
    gradient: 'from-amber-600 to-orange-500',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-warm-50/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-amber-600 tracking-widest uppercase mb-3">
            Platform Features
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Built for{' '}
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Families
            </span>
            , Not Corporations
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Every feature is designed around privacy, simplicity, and emotional
            connection. No complicated dashboards — just meaningful stories told
            in the voices you love.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group bg-card rounded-2xl p-6 border border-border/50 hover:shadow-lg hover:border-amber-200/50 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
