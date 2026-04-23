'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Daughter & Mother',
    quote:
      "My mother passed away last year, but through Voice Vault, my children still hear her bedtime stories every night. They say goodnight to grandma in her own voice. I can't put a price on that.",
    initials: 'SJ',
  },
  {
    name: 'David Chen',
    role: 'Grandson',
    quote:
      "My grandfather recorded over 40 stories about growing up in Taiwan. When the AI narrates them back in his exact voice, with the same pauses and laughs — it brings tears to my eyes every time.",
    initials: 'DC',
  },
  {
    name: 'Maria Rodriguez',
    role: 'Family Archivist',
    quote:
      "We bought the Family Heritage plan and recorded all four grandparents. Now we have an interactive family history that my kids actually want to explore. The RAG knowledge base pulls in old photos and recipes too.",
    initials: 'MR',
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold text-primary tracking-widest uppercase mb-2">
            Family Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Voices That{' '}
            <span className="text-primary">Move Hearts</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-sm"
            >
              <Quote className="w-6 h-6 text-primary/20 mb-3" />
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-1 mt-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-3 h-3 text-primary/60 fill-primary/60" />
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-primary">{t.initials}</span>
                </div>
                <div>
                  <p className="text-xs font-semibold">{t.name}</p>
                  <p className="text-[10px] text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
