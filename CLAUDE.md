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

## Project Setup

As this project is in its initial stage, no build system, dependencies, or scripts exist yet. When they are added, document them below.

### Future Sections to Add

When the project evolves, update this file to include:

- **Tech Stack** — languages, frameworks, key libraries
- **Installation** — how to clone and set up the dev environment
- **Running the App** — commands to start development server
- **Testing** — how to run tests, test conventions, coverage requirements
- **Linting / Formatting** — tools used, how to run them, auto-fix commands
- **Environment Variables** — required env vars and where to configure them
- **Directory Structure** — description of key directories and their purpose
- **Architecture** — high-level system design, key modules, data flow
- **CI/CD** — what checks run on PRs, deployment process

---

## Updating This File

This file should be kept current. Update it when:
- The tech stack or major dependencies change
- New conventions or patterns are adopted
- Build/test/lint commands change
- New workflow steps are introduced

The goal is that any AI assistant (or new developer) can read this file and immediately understand how to work effectively in this codebase.
