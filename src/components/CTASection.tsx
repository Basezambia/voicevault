'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Mic, Sparkles, ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-600 via-amber-500 to-orange-500" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
          </div>

          {/* Content */}
          <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-8"
            >
              <Mic className="w-8 h-8 text-white" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl mx-auto">
              Don&apos;t Wait Until Their Voice Is Gone
            </h2>

            <p className="mt-6 text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
              Every day, priceless family stories and voices are lost forever.
              Start preserving them today. In just 15 minutes, you can create a
              voice time capsule that will be cherished for generations.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-amber-700 hover:bg-amber-50 shadow-xl text-base px-8 h-13 font-semibold"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Start Your Voice Vault
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 text-base px-8 h-13"
              >
                Gift to a Loved One
              </Button>
            </div>

            <p className="mt-6 text-sm text-amber-200/80">
              One-time payment. Permanent storage. No subscription required.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
