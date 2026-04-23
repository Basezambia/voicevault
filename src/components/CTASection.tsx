'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Mic, Sparkles, ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary" />
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          </div>

          <div className="relative px-6 py-14 sm:px-12 sm:py-16 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6"
            >
              <Mic className="w-6 h-6 text-primary-foreground" />
            </motion.div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground tracking-tight max-w-2xl mx-auto">
              Don&apos;t Wait Until Their Voice Is Gone
            </h2>

            <p className="mt-4 text-sm sm:text-base text-primary-foreground/70 max-w-lg mx-auto leading-relaxed">
              Every day, priceless family stories and voices are lost forever. Start preserving them today. In just 15 minutes, you can create a voice time capsule that will be cherished for generations.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" className="bg-card text-foreground hover:bg-card/90 shadow-lg text-sm px-6 h-11">
                <Sparkles className="w-4 h-4 mr-2" />
                Start Your Voice Vault
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 text-sm px-6 h-11"
              >
                Gift to a Loved One
              </Button>
            </div>

            <p className="mt-4 text-[10px] text-primary-foreground/50">
              One-time payment. Permanent storage. No subscription required.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
