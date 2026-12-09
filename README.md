# ArindamGPT — AI-Powered Developer Portfolio

An interactive, AI-powered personal developer portfolio for **Arindam Rakshit** (Computer Science Engineering Graduate | Java Full Stack Developer | Backend Developer), built with **Next.js 16, React, TypeScript, Tailwind CSS, Framer Motion, and OpenAI**.

## Features

- **ArindamGPT AI Assistant**: Conversational AI chatbot grounded in verified resume data, with word-by-word streaming typewriter responses, suggested recruiter questions, and an automatic deterministic fallback when `OPENAI_API_KEY` is not set.
- **Projects Showcase**: Detailed cards for **BidX** (Real-Time High-Concurrency Auction Platform) and **LiveBoard** (Real-Time Collaborative Task Management Platform) with interactive screenshot galleries and lightbox zoom.
- **Technical Skills & Timeline**: Categorized skills visualization, vertical Education & Internship timeline, Certifications, and Achievements.
- **Animated UI**: Floating colourful tech stack logos background, cycling role text, springy sidebar & social buttons, and Dark/Light theme toggle.
- **Resume Download**: One-click PDF resume download.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React + Custom Brand SVGs
- **AI**: OpenAI API (`gpt-4o-mini`) via secure Next.js API Route (`/api/chat`)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (optional for live OpenAI responses):
   ```bash
   cp .env.example .env.local
   ```
   Add your `OPENAI_API_KEY` to `.env.local`.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

Deploy easily to **Vercel**:
```bash
vercel --prod
```
Set `OPENAI_API_KEY` in your Vercel project's Environment Variables.
