# Career Agent

> Your AI-Powered Career Mission Control

Career Agent is an intelligent job hunting platform that combines AI-powered job matching, automated application generation, and comprehensive career tracking to help you land your dream job.

## Features

- **Smart Job Matching**: AI analyzes your resume and skills to find the perfect job opportunities with detailed match scores and reasoning
- **Auto-Generate Applications**: Create tailored resumes and compelling cover letters for each job in seconds using Ollama and Groq
- **Unified Dashboard**: Monitor all applications, interviews, and offers in one beautiful, glassmorphic UI
- **Career Analytics**: Track your job search progress with insightful metrics and visualizations
- **Resume Analysis**: Automatically extract skills and optimize your profile using LLMs

## Tech Stack

### Frontend
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS v4** with custom Mission Control theme
- **shadcn/ui** components with dark mode
- **Framer Motion** for smooth animations

### Backend
- **Prisma** ORM with SQLite database
- **Next.js API Routes** for serverless functions
- **TanStack Query** for data fetching

### AI/LLM
- **Ollama** for local LLM inference (job matching)
- **Groq** for fast cloud LLM (cover letters, resume tailoring)

## Project Structure

```
career-agent/
├── app/
│   ├── (auth)/              # Authentication routes
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/         # Protected dashboard routes
│   │   ├── dashboard/       # Main dashboard
│   │   ├── jobs/            # Job listings
│   │   ├── applications/    # Application tracker
│   │   ├── analytics/       # Career analytics
│   │   └── settings/        # User settings
│   ├── onboard/             # Onboarding flow
│   ├── api/                 # API routes
│   │   ├── profile/         # Profile management
│   │   ├── jobs/            # Job CRUD
│   │   ├── match/           # AI job matching
│   │   ├── generate/        # Content generation
│   │   └── scrape/          # Job scraping
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Landing page
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── landing/             # Landing page components
│   ├── dashboard/           # Dashboard components
│   ├── jobs/                # Job-related components
│   └── shared/              # Shared components
├── lib/
│   ├── db/
│   │   ├── prisma.ts        # Prisma client
│   │   └── schema.prisma    # Database schema
│   ├── llm/
│   │   ├── ollama-client.ts # Ollama integration
│   │   └── groq-client.ts   # Groq integration
│   ├── scrapers/            # Job board scrapers
│   ├── utils/               # Utility functions
│   └── types/               # TypeScript types
├── public/                  # Static assets
├── prisma/                  # Prisma migrations
└── scripts/                 # Utility scripts
```

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Career Agent                           │
├─────────────────────────────────────────────────────────────┤
│  Frontend (Next.js 15 + React)                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Landing    │  │   Dashboard  │  │     Jobs     │      │
│  │     Page     │  │   Analytics  │  │  Applications│      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
├─────────────────────────────────────────────────────────────┤
│  API Layer (Next.js API Routes)                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Profile  │  │   Jobs   │  │  Match   │  │ Generate │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
├─────────────────────────────────────────────────────────────┤
│  AI/LLM Services                                            │
│  ┌──────────────────┐          ┌──────────────────┐        │
│  │  Ollama (Local)  │          │  Groq (Cloud)    │        │
│  │  - Job Matching  │          │  - Cover Letters │        │
│  │  - Skill Extract │          │  - Resume Tailor │        │
│  └──────────────────┘          └──────────────────┘        │
├─────────────────────────────────────────────────────────────┤
│  Database (SQLite + Prisma)                                 │
│  ┌──────┐  ┌─────────┐  ┌─────┐  ┌──────────┐  ┌────────┐ │
│  │ User │  │ Profile │  │ Job │  │JobMatch  │  │  App   │ │
│  └──────┘  └─────────┘  └─────┘  └──────────┘  └────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Ollama installed locally (or Ollama Cloud access)
- Groq API key

### Installation

1. **Clone and navigate to the project**
   ```bash
   cd career-agent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your configuration:
   ```env
   DATABASE_URL="file:./dev.db"
   OLLAMA_BASE_URL="http://localhost:11434"
   GROQ_API_KEY="your-groq-api-key"
   ```

4. **Initialize the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start Ollama (if running locally)**
   ```bash
   ollama serve
   ollama pull llama3.2
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open the app**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | SQLite database path | `file:./dev.db` |
| `OLLAMA_BASE_URL` | Ollama API endpoint | `http://localhost:11434` |
| `GROQ_API_KEY` | Groq API key | Required |
| `NODE_ENV` | Environment | `development` |

## Database Schema

### Models

- **User**: Authentication and user data
- **Profile**: Resume, skills, domains, preferences
- **Job**: Scraped job listings
- **JobMatch**: AI-generated job matches with scores
- **Application**: Application tracking with status

## API Endpoints

### Jobs
- `GET /api/jobs` - List jobs with filters
- `POST /api/jobs` - Create new job listing

### Profile
- `GET /api/profile?userId={id}` - Get user profile
- `POST /api/profile` - Create/update profile with AI skill extraction

### Matching
- `POST /api/match` - Generate AI job match score

### Generation
- `POST /api/generate` - Generate cover letter or tailored resume

## Mission Control Theme

The app uses a custom "Mission Control" dark theme:

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Space | `#0A1628` | Primary background |
| Quantum Cyan | `#00E5FF` | Secondary accent |
| Nebula Purple | `#7C3AED` | Accent |
| Success | `#10B981` | Success states |
| Warning | `#F59E0B` | Warning states |
| Danger | `#EF4444` | Error states |

## Development

### Code Style
- TypeScript strict mode enabled
- ESLint + Prettier configured
- Tailwind CSS v4 with custom theme

### Testing
```bash
npm run test
```

### Building
```bash
npm run dev    # Development server (recommended)
npm run build  # Production build
npm start      # Start production server
```

## Known Issues

### Prisma 7 + Next.js 16 Build Compatibility
There's a known compatibility issue between Prisma 7 and Next.js 16's Turbopack during production builds. The development server works perfectly.

**Workaround:**
- Use `npm run dev` for development (fully functional)
- For production, consider downgrading to Prisma 6 or wait for compatibility fix
- Alternative: Use Vercel deployment which handles this automatically

This issue is tracked in the Prisma repository and should be resolved in upcoming releases.

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Docker
```bash
docker build -t career-agent .
docker run -p 3000:3000 career-agent
```

## Roadmap

- [ ] NextAuth integration for authentication
- [ ] Real-time job scraping from major boards
- [ ] Email notifications for job matches
- [ ] Chrome extension for one-click applications
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Resume builder with templates

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation
- Join our Discord community

---

Built with Next.js 15, Ollama, Groq, and Prisma. Made with care for job seekers everywhere.
