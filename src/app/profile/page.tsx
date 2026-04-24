'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ProfileHeader } from '@/components/profile/ProfileHeader'
import { VoiceVault } from '@/components/profile/VoiceVault'
import { VoiceCloneUpload } from '@/components/profile/VoiceCloneUpload'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Loader2 } from 'lucide-react'

export default function ProfilePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<any>(null)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      // Auto-login for MVP
      await fetch('/api/auth/login', { method: 'POST' })
      
      const response = await fetch('/api/user/profile')
      if (response.ok) {
        const data = await response.json()
        setProfile(data.profile)
      }
    } catch (error) {
      console.error('Failed to load profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshVoices = async () => {
    await loadProfile()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load profile</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProfileHeader user={profile} onUpdate={loadProfile} />
          
          <Tabs defaultValue="vault" className="mt-8">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="vault">Voice Vault</TabsTrigger>
              <TabsTrigger value="clone">Clone Voice</TabsTrigger>
            </TabsList>
            
            <TabsContent value="vault" className="mt-6">
              <VoiceVault voices={profile.voices} onRefresh={refreshVoices} />
            </TabsContent>
            
            <TabsContent value="clone" className="mt-6">
              <VoiceCloneUpload onSuccess={refreshVoices} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
