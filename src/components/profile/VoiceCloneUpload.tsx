'use client'

import { useState, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Upload, Mic, CheckCircle, AlertCircle, Shield, FileAudio } from 'lucide-react'
import { toast } from 'sonner'

interface VoiceCloneUploadProps {
  onSuccess: () => void
}

export function VoiceCloneUpload({ onSuccess }: VoiceCloneUploadProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [verificationMethod, setVerificationMethod] = useState<string>('consent_recording')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('audio/')) {
        toast.error('Please upload an audio file')
        return
      }
      
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB')
        return
      }
      
      setAudioFile(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name || !audioFile) {
      toast.error('Please provide a name and audio file')
      return
    }

    setUploading(true)
    setProgress(0)

    try {
      const formData = new FormData()
      formData.append('name', name)
      formData.append('description', description)
      formData.append('audio', audioFile)
      formData.append('verificationMethod', verificationMethod)
      
      // Add verification data based on method
      const verificationData = {
        method: verificationMethod,
        timestamp: new Date().toISOString(),
        consentGiven: true,
      }
      formData.append('verificationData', JSON.stringify(verificationData))

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90))
      }, 500)

      const response = await fetch('/api/voices/clone', {
        method: 'POST',
        body: formData,
      })

      clearInterval(progressInterval)
      setProgress(100)

      if (response.ok) {
        toast.success('Voice cloned successfully!')
        setName('')
        setDescription('')
        setAudioFile(null)
        setVerificationMethod('consent_recording')
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
        onSuccess()
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to clone voice')
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error('An error occurred while cloning the voice')
    } finally {
      setUploading(false)
      setProgress(0)
    }
  }

  return (
    <Card className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Clone a Voice</h2>
        <p className="text-muted-foreground">
          Upload a clear audio recording (at least 30 seconds) to create a voice clone.
          For best results, use high-quality audio with minimal background noise.
        </p>
      </div>

      <Alert className="mb-6">
        <Shield className="w-4 h-4" />
        <AlertDescription>
          <strong>Voice Ownership Verification:</strong> By uploading audio, you confirm that you have
          the right to clone this voice. We implement verification measures to ensure ethical use.
        </AlertDescription>
      </Alert>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name">Voice Name *</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Grandma's Voice, Dad's Stories"
            required
          />
        </div>

        <div>
          <Label htmlFor="description">Description (Optional)</Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add context about this voice..."
            rows={3}
          />
        </div>

        <div>
          <Label>Verification Method *</Label>
          <RadioGroup value={verificationMethod} onValueChange={setVerificationMethod} className="mt-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="consent_recording" id="consent" />
              <Label htmlFor="consent" className="font-normal cursor-pointer">
                Consent Recording - I have explicit permission to clone this voice
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="self_voice" id="self" />
              <Label htmlFor="self" className="font-normal cursor-pointer">
                This is my own voice
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="family_member" id="family" />
              <Label htmlFor="family" className="font-normal cursor-pointer">
                Family member with documented consent
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label htmlFor="audio">Audio File *</Label>
          <div className="mt-2">
            <input
              ref={fileInputRef}
              id="audio"
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="hidden"
              required
            />
            <Button
              type="button"
              variant="outline"
              className="w-full h-32 border-dashed"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="flex flex-col items-center gap-2">
                {audioFile ? (
                  <>
                    <FileAudio className="w-8 h-8 text-primary" />
                    <span className="font-medium">{audioFile.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {(audioFile.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-muted-foreground" />
                    <span className="font-medium">Click to upload audio</span>
                    <span className="text-xs text-muted-foreground">
                      MP3, WAV, M4A (max 10MB)
                    </span>
                  </>
                )}
              </div>
            </Button>
          </div>
        </div>

        {uploading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Cloning voice...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        )}

        <Button type="submit" disabled={uploading} className="w-full">
          {uploading ? (
            <>
              <Mic className="w-4 h-4 mr-2 animate-pulse" />
              Cloning Voice...
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Clone Voice
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 p-4 bg-muted rounded-lg">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          Tips for Best Results
        </h3>
        <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
          <li>Use at least 30 seconds of clear speech</li>
          <li>Minimize background noise</li>
          <li>Ensure consistent audio quality</li>
          <li>Speak naturally and clearly</li>
          <li>Avoid music or multiple speakers</li>
        </ul>
      </div>
    </Card>
  )
}
