'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Menu, Heart, X } from 'lucide-react'

const navLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Stories', href: '#stories' },
  { label: 'Voice Engine', href: '#voice-engine' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
]

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
        <Heart className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
      </div>
      <div className="flex flex-col">
        <span className="text-base font-bold tracking-tight leading-none">
          Voice Vault
        </span>
        <span className="text-[9px] text-primary font-medium tracking-widest uppercase leading-none mt-0.5">
          Family Stories
        </span>
      </div>
    </div>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-xl shadow-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Logo />

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-secondary"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground text-sm"
            onClick={() => window.location.href = '/profile'}
          >
            My Profile
          </Button>
          <Button 
            size="sm" 
            className="bg-primary text-primary-foreground text-sm"
            onClick={() => window.location.href = '/profile'}
          >
            Get Started
          </Button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-background p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <Logo />
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setMobileOpen(false)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-col p-3 gap-1">
                  {navLinks.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => scrollTo(link.href)}
                      className="px-3 py-2.5 text-left text-sm text-foreground hover:bg-secondary rounded-lg transition-colors"
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
                <div className="mt-auto p-3 border-t border-border flex flex-col gap-2">
                  <Button 
                    variant="outline" 
                    className="w-full text-sm"
                    onClick={() => window.location.href = '/profile'}
                  >
                    My Profile
                  </Button>
                  <Button 
                    className="w-full bg-primary text-primary-foreground text-sm"
                    onClick={() => window.location.href = '/profile'}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  )
}
