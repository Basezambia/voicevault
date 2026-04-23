'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Sparkles, Crown, Gift } from 'lucide-react'

const plans = [
  {
    name: 'Family Starter',
    price: '$149',
    description: 'Perfect for preserving one voice',
    icon: Sparkles,
    features: [
      '1 voice clone & permanent storage',
      '30 minutes of story recording',
      '5 stories in the archive',
      'Share with up to 5 family members',
      'Web & mobile access',
      'Standard voice quality',
    ],
    cta: 'Start Preserving',
    popular: false,
    gradient: 'from-amber-100 to-amber-50',
    border: 'border-amber-200/50',
  },
  {
    name: 'Family Heritage',
    price: '$349',
    description: 'The complete family archive',
    icon: Crown,
    features: [
      'Up to 5 voice clones & storage',
      '3 hours of story recording',
      'Unlimited stories in archive',
      'Share with up to 25 family members',
      'Web, iOS, Android & phone access',
      'Premium voice quality with emotion',
      'RAG knowledge base with 100 uploads',
      'AI storytelling agent',
      'Interactive conversation mode',
    ],
    cta: 'Get Family Heritage',
    popular: true,
    gradient: 'from-amber-500 to-amber-600',
    border: 'border-amber-400',
  },
  {
    name: 'Legacy Gift',
    price: '$199',
    description: 'Give the gift of voice preservation',
    icon: Gift,
    features: [
      '1 voice clone & permanent storage',
      '30 minutes of story recording',
      '5 stories in the archive',
      'Beautiful gift box with QR code',
      'Easy setup for non-tech family',
      'Share with up to 10 family members',
    ],
    cta: 'Gift a Vault',
    popular: false,
    gradient: 'from-amber-100 to-amber-50',
    border: 'border-amber-200/50',
  },
]

export function PricingSection() {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null)

  return (
    <section id="pricing" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-amber-600 tracking-widest uppercase mb-3">
            One-Time Payment
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            No Subscriptions.{' '}
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              No Hidden Fees.
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Pay once, preserve forever. Your family&apos;s voices and stories are
            stored permanently — no monthly bills, no expiration dates, no
            surprises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredPlan(i)}
              onMouseLeave={() => setHoveredPlan(null)}
              className={`relative bg-card rounded-2xl border ${plan.border} overflow-hidden transition-all duration-300 ${
                plan.popular ? 'shadow-xl shadow-amber-500/10 scale-[1.02]' : 'hover:shadow-lg'
              } ${hoveredPlan === i ? 'translate-y-[-4px]' : ''}`}
            >
              {plan.popular && (
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-center text-sm font-semibold py-2">
                  Most Popular
                </div>
              )}

              <div className="p-8">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4`}
                >
                  <plan.icon
                    className={`w-6 h-6 ${plan.popular ? 'text-white' : 'text-amber-600'}`}
                  />
                </div>

                <h3 className="text-xl font-bold text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    one-time
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.popular ? 'text-amber-400' : 'text-amber-500'
                        }`}
                      />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full mt-8 h-11 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25'
                      : 'bg-foreground text-background hover:bg-foreground/90'
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              30-day money-back guarantee
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              End-to-end encrypted
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              Permanent storage included
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
