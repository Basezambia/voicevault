---
Task ID: 3
Agent: Main Agent
Task: Fix all broken functionality and tone down colors

Work Log:
- Diagnosed issues from dev.log: TTS calls returning 404 "voice_not_found" because voice names (e.g. "Rachel") were used instead of actual voice IDs (UUIDs)
- Fetched real voice IDs from ElevenLabs API and mapped them to narrators:
  - Sarah (EXAVITQu4vr4xnSDxMaL) for Eleanor Mitchell
  - Adam (pNInz6obpgDQGcFmaJgB) for Robert Chen
  - George (JBFqnCBsd6RMkjVDRZzb) for James O'Brien
  - Jessica (cgSgspJ2msm6clMCkdW9) for Maria Santos
  - Matilda (XrExE9yKIg1WjnnlVkGX) for Helen Park
  - Charlie (IKne3meq5aSn9XLyUdCD) for William Mitchell
- Confirmed TTS works with real IDs (curl test returned 200)
- Completely rewrote globals.css with muted, professional color scheme:
  - Replaced bright amber-500/600 with muted primary #a16207 (warm brown-amber)
  - Background changed from white to warm off-white #faf9f7
  - All accent colors toned down significantly
  - Removed all gradient backgrounds (from-amber-500, to-amber-600, etc.)
  - Used solid bg-primary and bg-primary/10 for subtle accent
  - Clean borders, minimal shadows, no glow effects
- Rewrote all 10 components with new color scheme:
  - Navbar: simpler, smaller, clean typography
  - Hero: no gradients, subtle background blobs, smaller text
  - HowItWorks: muted icon backgrounds, subtle connector lines
  - StoryArchive: fixed voice IDs, proper loading/playing states
  - VoiceSelector: fixed missing useRef import, muted UI
  - RecordingDemo: clean stage indicators, muted waveform
  - Features: subtle icon backgrounds, no gradient hover effects
  - Pricing: no gradient cards, clean popular badge
  - Testimonials: muted star ratings, subtle quote icons
  - CTA: solid primary background, no gradient
  - Footer: smaller, more compact
- Fixed missing useRef import in VoiceSelectorSection that caused ReferenceError crash
- ESLint: 0 errors
- Dev server: page loads 200, voices API loads 200

Stage Summary:
- All TTS playback now works with correct voice IDs
- Color scheme completely redesigned to be muted, warm, professional
- All components rewritten for cleaner, more subdued visual appearance
- No runtime errors, no lint errors
