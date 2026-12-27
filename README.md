# Mohd Saif Ansari — Developer Portfolio

Personal developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP, and Lenis.

## Features

- **Editorial Portfolio Architecture:** Multi-route Next.js 16 application (`/`, `/about`, `/experience`, `/projects`, `/certifications`, `/contact`) sharing a cohesive deep navy (`#101a38`), warm ivory (`#f5f1e8`), and coral (`#e85b50`) palette with torn-paper SVG section transitions.
- **Route Transitions & Scroll Choreography:** Persistent curtain route transition provider (`PageTransitionProvider`), Lenis smooth scrolling (`SmoothScroll`), and GSAP + ScrollTrigger reveals coordinated with initial paint and `prefers-reduced-motion`.
- **Selected Work Showcase:** Filterable project archive (`All`, `Web`, `AI / ML`, `Extension`) and featured homepage preview with custom interactive cover cards.
- **Live GitHub Activity (`/about`):** Server-side GitHub GraphQL route (`/api/github-activity`) with 1-hour response caching rendering a 28-day activity line chart and 26-week contribution heatmap.
- **Contact Form (`/contact`):** Web3Forms submission flow with client-side field sanitization, validation, honeypot spam guard, and one-click email copying.
- **SEO & App Icons:** Route-specific metadata (`src/lib/metadata.ts`) and custom circular SVG/ICO/PNG icons (`src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png`).

## Tech Stack

- **Framework:** Next.js 16.5.3 (App Router, Cache Components, Partial Prefetching, Turbopack)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Animation & Scroll:** GSAP 3 (ScrollTrigger), Lenis
- **Typography:** `DM Sans` and `Space Grotesk` via `next/font/google`
- **External Services:** GitHub GraphQL API (contribution stats), Web3Forms (contact submissions)

## Screenshots

- _Home Hero & Selected Work — add screenshot path here_
- _About & GitHub Activity — add screenshot path here_
- _Experience & Selected Work Archive — add screenshot path here_

## Project Structure

```text
src/
├── app/
│   ├── api/github-activity/route.ts   # Server-side GitHub GraphQL endpoint
│   ├── about/page.tsx                 # Story, Education, Toolbox, GitHub Activity
│   ├── certifications/page.tsx        # Recognition & credentials
│   ├── contact/page.tsx               # Direct email copy, links & contact form
│   ├── experience/page.tsx            # Full career & open-source timeline
│   ├── projects/page.tsx              # Selected Work archive & category filters
│   ├── globals.css                    # Design tokens, keyframes & component styles
│   ├── layout.tsx                     # Root layout, fonts, metadata & providers
│   ├── page.tsx                       # Homepage sections
│   ├── icon.svg / favicon.ico / apple-icon.png
├── components/
│   ├── layout/                        # Header, Footer, SmoothScroll, PageTransitionProvider
│   ├── motion/                        # HeadingReveal, ParagraphReveal, ImageReveal, RevealBlock, BlurTextCycle
│   ├── sections/                      # HomeHero, HomeProjects, HomeAbout, HomeExperience, HomeCertifications, HomeContactCta, ProjectsArchive, ExperienceTimelineFull, HomeGitHubActivity
│   └── ui/                            # ProjectThumbnail, ContactForm, CopyEmailButton, EditorialMarks, TornPaperEdge, ImageProtection
├── data/                              # Typed portfolio content (site, about, experience, projects, certifications)
└── lib/                               # Shared GSAP helpers & page metadata builder
```

## Prerequisites

- Node.js 20+ and npm

## Installation & Local Development

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example` and configure your environment variables:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

| Variable | Scope | Description |
|---|---|---|
| `GITHUB_TOKEN` | Server-only (`process.env`) | GitHub Personal Access Token (`read:user` scope) used by `/api/github-activity`. Never expose publicly. |
| `GITHUB_USERNAME` | Server-only (`process.env`) | GitHub handle queried for contribution history. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Client-side | Public Web3Forms Access Key used by `ContactForm` to deliver messages to your configured inbox. |

See [`.env.example`](.env.example) for template values. Keep `.env.local` untracked in Git.

## Scripts & Verification

```bash
npm run lint        # Run ESLint across the project
npx tsc --noEmit    # Run TypeScript type checking
npm run build       # Create optimized production build
npm run start       # Serve production build locally
```

## Deployment

This application is configured for standard Node.js hosting or **Vercel**:

1. Connect the repository to Vercel (or run `npm run build` followed by `npm run start` on your Node.js server).
2. Add `GITHUB_TOKEN`, `GITHUB_USERNAME`, and `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in your hosting provider's environment variable settings.
3. Deploy — static routes prerender automatically while `/api/github-activity` runs dynamically on the Node.js runtime.

## External Service Notes

- **GitHub Activity:** If `GITHUB_TOKEN` or `GITHUB_USERNAME` is unset, `/api/github-activity` returns HTTP `503` (`NOT_CONFIGURED`) and displays a clean configuration prompt on `/about` without fabricated data.
- **Contact Form:** Submissions post directly from the browser to `https://api.web3forms.com/submit` using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (public by design for Web3Forms).
