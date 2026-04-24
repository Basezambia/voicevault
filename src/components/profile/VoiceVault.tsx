'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Mic, Play, Trash2, CheckCircle, Clock, XCircle, Shield } from 'lucide-react'
import { toast } from 'sonner'

interface Voice {
  id: string
  name: string
  description: string | null
  voiceId: string
  status: string
  isVerified: boolean
  verificationMethod: string | null
  createdAt: string
  audioSampleUrl: string
}

interface VoiceVaultProps {
  voices: Voice[]
  onRefresh: () => void
}

export function VoiceVault({ voices, onRefresh }: VoiceVaultProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [playingId, setPlayingId] = useState<string | null>(null)

  const handleDelete = async () => {
    if (!deleteId) return
    
    setDeleting(true)
    try {
      const response = await fetch(`/api/voices/delete?id=${deleteId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast.success('Voice deleted successfully')
        onRefresh()
      } else {
        toast.error('Failed to delete voice')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setDeleting(false)
      setDeleteId(null)
    }
  }

  const playAudioSample = (audioUrl: string, voiceId: string) => {
    if (playingId === voiceId) {
      setPlayingId(null)
      return
    }

    const audio = new Audio(audioUrl)
    setPlayingId(voiceId)
    audio.play()
    audio.onended = () => setPlayingId(null)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'processing':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready':
        return 'Ready'
      case 'processing':
        return 'Processing'
      case 'failed':
        return 'Failed'
      default:
        return status
    }
  }

  if (voices.length === 0) {
    return (
      <Card className="p-12 text-center">
        <Mic className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No voices yet</h3>
        <p className="text-muted-foreground mb-6">
          Clone your first voice to get started preserving family memories
        </p>
      </Card>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {voices.map((voice) => (
          <Card key={voice.id} className="p-4 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{voice.name}</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    {getStatusIcon(voice.status)}
                    <span className="text-xs text-muted-foreground">
                      {getStatusText(voice.status)}
                    </span>
                  </div>
                </div>
              </div>
              
              {voice.isVerified && (
                <Badge variant="secondary" className="gap-1">
                  <Shield className="w-3 h-3" />
                  Verified
                </Badge>
              )}
            </div>

            {voice.description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {voice.description}
              </p>
            )}

            <div className="flex items-center gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => playAudioSample(voice.audioSampleUrl, voice.id)}
                disabled={!voice.audioSampleUrl}
              >
                <Play className="w-4 h-4 mr-2" />
                {playingId === voice.id ? 'Playing...' : 'Preview'}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDeleteId(voice.id)}
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>

            <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
              Created {new Date(voice.createdAt).toLocaleDateString()}
            </div>
          </Card>
        ))}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Voice</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this voice? This action cannot be undone.
              All stories using this voice will no longer be able to generate audio.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
