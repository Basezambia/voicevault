'use client'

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
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold text-primary tracking-widest uppercase mb-2">
            One-Time Payment
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            No Subscriptions.{' '}
            <span className="text-primary">No Hidden Fees.</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground max-w-xl mx-auto">
            Pay once, preserve forever. No monthly bills, no expiration dates.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative bg-card rounded-2xl border overflow-hidden transition-shadow ${
                plan.popular ? 'border-primary/40 shadow-md' : 'border-border shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="bg-primary text-primary-foreground text-center text-xs font-semibold py-1.5">
                  Most Popular
                </div>
              )}

              <div className="p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <plan.icon className="w-5 h-5 text-primary" />
                </div>

                <h3 className="text-base font-bold">{plan.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{plan.description}</p>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-xs text-muted-foreground">one-time</span>
                </div>

                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 mt-0.5 text-primary flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full mt-5 h-9 text-sm ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-foreground text-background'
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            30-day money-back guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            End-to-end encrypted
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            Permanent storage included
          </span>
        </div>
      </div>
    </section>
  )
}
