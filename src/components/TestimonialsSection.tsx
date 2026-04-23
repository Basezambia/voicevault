'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Daughter & Mother',
    quote:
      'My mother passed away last year, but through Voice Vault, my children still hear her bedtime stories every night. They say goodnight to grandma in her own voice. I can\'t put a price on that.',
    rating: 5,
    initials: 'SJ',
  },
  {
    name: 'David Chen',
    role: 'Grandson',
    quote:
      'My grandfather recorded over 40 stories about growing up in Taiwan. When the AI narrates them back in his exact voice, with the same pauses and laughs — it brings tears to my eyes every time.',
    rating: 5,
    initials: 'DC',
  },
  {
    name: 'Maria Rodriguez',
    role: 'Family Archivist',
    quote:
      'We bought the Family Heritage plan and recorded all four grandparents. Now we have an interactive family history that my kids actually want to explore. The RAG knowledge base pulls in old photos and recipes too.',
    rating: 5,
    initials: 'MR',
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-amber-600 tracking-widest uppercase mb-3">
            Family Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Voices That{' '}
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Move Hearts
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm"
            >
              <Quote className="w-8 h-8 text-amber-300 mb-4" />

              <p className="text-muted-foreground leading-relaxed italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-1 mt-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
