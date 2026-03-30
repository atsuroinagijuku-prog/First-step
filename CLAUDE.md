# CLAUDE.md

This file provides guidance for AI assistants (Claude and others) working in this repository.

## Repository Overview

**Name:** First-step
**Status:** Early-stage / initial setup
**Primary branch:** `main`
**Repository:** atsuroinagijuku-prog/First-step

This repository is at its earliest stage — currently containing only a README. As the project grows, this file should be updated to reflect the actual tech stack, conventions, and workflows.

---

## Git Workflow

### Branch Naming

- Feature branches: `feature/<short-description>`
- Bug fix branches: `fix/<short-description>`
- Documentation branches: `docs/<short-description>`
- AI-assisted branches: `claude/<task-description>-<session-id>`

### Development Flow

1. Create a branch from `main` for every change
2. Make focused, atomic commits with clear messages
3. Push the branch and open a pull request targeting `main`
4. Never push directly to `main`

### Commit Message Convention

Use imperative mood, short subject line (≤72 chars):

```
Add user authentication module
Fix null pointer in payment handler
Update README with setup instructions
```

For larger commits, add a body after a blank line explaining *why*, not *what*.

### Git Commands

```bash
# Create and switch to a new branch
git checkout -b feature/my-feature

# Stage and commit
git add <files>
git commit -m "Your message"

# Push and set upstream
git push -u origin feature/my-feature
```

---

## Development Guidelines for AI Assistants

### General Principles

- **Read before editing.** Always read a file before modifying it.
- **Minimal changes.** Only make changes that are directly requested or clearly necessary. Do not refactor surrounding code, add comments, or improve unrelated areas.
- **No speculative features.** Do not add error handling, fallbacks, or abstractions for scenarios not described in the task.
- **Prefer editing over creating.** Modify existing files rather than creating new ones when possible.
- **Security first.** Avoid introducing vulnerabilities (XSS, SQL injection, command injection, etc.). Validate at system boundaries only.

### Before Making Changes

1. Read the relevant files to understand current implementation
2. Understand the existing patterns and conventions
3. Plan the minimal change required
4. Implement, then verify the change is correct

### Risky Operations

Always confirm with the user before:
- Deleting files or branches
- Force-pushing
- Resetting git history
- Modifying CI/CD pipelines
- Pushing to shared/protected branches

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Noto Sans JP (Google Fonts)

## Project Setup

```bash
npm install
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint
```

## Directory Structure

```
/
├── app/
│   ├── layout.tsx      # Root layout, metadata, global CSS import
│   ├── page.tsx        # Home page — composes all sections
│   └── globals.css     # Tailwind directives + custom component classes
├── components/
│   ├── Header.tsx      # Sticky nav with mobile hamburger menu
│   ├── Hero.tsx        # Full-screen hero with headline, stats, CTAs
│   ├── Features.tsx    # 6-card grid of selling points
│   ├── ContactForm.tsx # Contact / trial application form
│   └── Footer.tsx      # Footer with links and contact info
├── public/             # Static assets (images, icons)
├── tailwind.config.ts  # Tailwind theme (colors, fonts)
├── next.config.js
└── tsconfig.json
```

## Conventions

- **Client components** that use React state/hooks must have `'use client'` at the top
- **Server components** (default) for layout and static sections — no directive needed
- Custom Tailwind classes (`.btn-primary`, `.section-title`, etc.) live in `globals.css` under `@layer components`
- All Japanese text is inline in the component; no i18n library used
- Colors use the `primary` palette (blue) and `accent` palette (amber) defined in `tailwind.config.ts`

## Key Pages / Sections

| Section | Component | Description |
|---|---|---|
| Hero | `Hero.tsx` | Gradient hero with headline, stats, CTA buttons |
| Features | `Features.tsx` | 6-card grid explaining why students choose 稲義塾 |
| Contact | `ContactForm.tsx` | Trial lesson application form with grade/subject selects |

## Future Sections to Add

- **Pricing** — course plans and fees
- **Testimonials** — student/parent success stories
- **FAQ** — common questions
- **Blog / Study Tips** — SEO content
- **Backend / API route** — wire up ContactForm to real email service (e.g., Resend, SendGrid)

---

## Updating This File

This file should be kept current. Update it when:
- The tech stack or major dependencies change
- New conventions or patterns are adopted
- Build/test/lint commands change
- New workflow steps are introduced

The goal is that any AI assistant (or new developer) can read this file and immediately understand how to work effectively in this codebase.
