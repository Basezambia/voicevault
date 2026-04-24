# Voice Preservation Vault

A Next.js application for cloning and preserving voices using ElevenLabs API. Create a digital voice vault to preserve family stories and memories for generations.

## Features

- **Voice Cloning**: Upload audio samples to create high-quality voice clones
- **Voice Vault**: Manage and organize your cloned voices
- **Voice Verification**: Built-in verification system to ensure ethical voice cloning
- **User Profiles**: Personal dashboard to manage voices and stories
- **Auto-Login MVP**: Simplified authentication for rapid prototyping

## Tech Stack

- **Framework**: Next.js 16 with React 19
- **Database**: SQLite with Prisma ORM
- **UI**: Tailwind CSS + shadcn/ui components
- **Voice AI**: ElevenLabs API
- **Runtime**: Bun

## Getting Started

### Prerequisites

- Bun installed
- ElevenLabs API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd voice-preservation-vault
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your ElevenLabs API key:
```
DATABASE_URL=file:./db/custom.db
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

4. Generate Prisma client and push database schema:
```bash
bunx prisma generate
bunx prisma db push
```

5. Run the development server:
```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── user/          # User profile endpoints
│   │   │   ├── voices/        # Voice management endpoints
│   │   │   └── tts/           # Text-to-speech endpoint
│   │   ├── profile/           # User profile page
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── profile/           # Profile-related components
│   │   └── ui/                # shadcn/ui components
│   └── lib/
│       ├── auth.ts            # Authentication utilities
│       └── db.ts              # Prisma client
└── db/
    └── custom.db              # SQLite database
```

## Features in Detail

### Voice Cloning
- Upload audio files (MP3, WAV, M4A)
- Automatic voice processing via ElevenLabs
- Verification methods for ethical use
- Real-time upload progress

### Voice Vault
- View all cloned voices
- Preview audio samples
- Delete voices
- Verification status badges

### User Profile
- Edit profile information
- View voice statistics
- Manage cloned voices

## API Endpoints

- `POST /api/auth/login` - Auto-login (MVP)
- `GET /api/user/profile` - Get user profile
- `PATCH /api/user/profile` - Update user profile
- `POST /api/voices/clone` - Clone a new voice
- `GET /api/voices/my-voices` - Get user's voices
- `DELETE /api/voices/delete` - Delete a voice
- `POST /api/tts` - Generate speech from text

## Database Schema

### User
- Profile information
- Voice collection
- Stories

### Voice
- Voice metadata
- ElevenLabs voice ID
- Verification status
- Audio samples

### Story
- Story content
- Associated voice
- Audio recordings

## Development

```bash
# Run development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start

# Database commands
bun run db:push      # Push schema changes
bun run db:generate  # Generate Prisma client
bun run db:migrate   # Run migrations
```

## Environment Variables

```env
DATABASE_URL=file:./db/custom.db
ELEVENLABS_API_KEY=your_api_key_here
```

## Future Enhancements

- [ ] Full authentication system (OAuth, email/password)
- [ ] Story creation and management
- [ ] Public story sharing
- [ ] Advanced voice verification (biometric, document upload)
- [ ] Voice usage analytics
- [ ] Export voices and stories
- [ ] Multi-language support

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
