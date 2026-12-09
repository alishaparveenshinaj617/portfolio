# Alisha — Full-Stack Developer Portfolio

A modern, accessible, high-performance personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

All personal copy, skills, experience, education, and project entries are centralized in `data/portfolio.ts` and `data/projects.ts` with clearly marked editable placeholders—no fabricated credentials, skills, or projects.

## Getting Started

### Prerequisites

- Node.js `>= 16.8` (built and verified on Node 16.15.0 with Next.js 13.5.6)
- npm `>= 8`

### Installation

```bash
npm install
```

Copy `.env.example` to `.env.local` and configure your environment variables:

```bash
cp .env.example .env.local
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical base URL for metadata, `sitemap.xml`, and `robots.txt` (defaults to `http://localhost:3000`). |
| `RESEND_API_KEY` | Optional | Resend API key for live contact form email delivery. |
| `CONTACT_EMAIL_TO` | Optional | Destination email address for contact form submissions. |
| `CONTACT_EMAIL_FROM` | Optional | Verified sender email address in Resend (e.g., `portfolio@yourdomain.com`). |

> **Note:** If `RESEND_API_KEY`, `CONTACT_EMAIL_TO`, or `CONTACT_EMAIL_FROM` are not set, `/api/contact` returns HTTP `503` with a clear configuration message rather than pretending the email was sent.

## Updating Portfolio Content

1. **Identity, About, Skills, Contact, Experience & Education:**
   Edit `data/portfolio.ts`:
   - Replace `[Editable Placeholder: ...]` strings with your real details.
   - Add your technologies inside `skills.categories` (no fabricated percentages).
   - Set `experience.enabled = true` and populate `experience.items` when adding employment history.
   - Set `education.enabled = true` and populate `degrees`, `certifications`, or `achievements` when ready.
   - Place your resume PDF in `public/resume/alisha-resume.pdf` and set `identity.resumeUrl` to `'/resume/alisha-resume.pdf'`.
   - Place your portrait in `public/images/` and set `identity.avatarUrl`.

2. **Projects & Case Studies:**
   Edit `data/projects.ts`:
   - Replace the sample placeholder entries (`isPlaceholder: true`) with your real projects and set `isPlaceholder: false`.
   - Add project screenshots to `public/images/projects/` and reference them in `thumbnailUrl` and `screenshots`.

## Production Build & Deployment

```bash
npm run typecheck
npm run build
npm run start
```

Deploy directly to **Vercel**, **Netlify**, or any Node.js hosting provider supporting Next.js App Router. Set your environment variables in your hosting provider's dashboard before deploying.
