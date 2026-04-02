# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

UIGen is an AI-powered React component generator with live preview. Users describe components in natural language, Claude generates them via the Vercel AI SDK, and they render in a split-panel interface (chat left, code/preview right).

## Commands

```bash
npm run dev          # Start dev server (Turbopack)
npm run build        # Production build
npm run lint         # ESLint
npm run test         # Run all Vitest tests
npm run setup        # Install deps + Prisma generate + migrations
npm run db:reset     # Reset SQLite database
```

Run a single test file:
```bash
npx vitest run src/lib/__tests__/file-system.test.ts
```

## Tech Stack

- **Next.js 15** (App Router, Turbopack) + **React 19** + **TypeScript 5**
- **Tailwind CSS v4** with **shadcn/ui** components
- **Vercel AI SDK** + **@ai-sdk/anthropic** for streaming Claude responses
- **Prisma** with SQLite for persistence
- **Monaco Editor** for code editing, **Babel standalone** for client-side JSX transform
- **Vitest** + **@testing-library/react** for tests

## Architecture

### Core Data Flow

1. User submits prompt → `/api/chat` route → `streamText()` with Claude
2. Claude calls tools (`str_replace_editor`, `file_manager`) to create/modify files
3. Virtual File System (VFS) updates in real-time on the client
4. `PreviewFrame` transforms JSX via Babel and renders in an iframe

### Key Abstractions

- **Virtual File System** (`src/lib/file-system.ts`): In-memory file tree that stores generated component code. Supports CRUD, serialization/deserialization for persistence. No disk writes.
- **Context Providers** (`src/lib/contexts/`): `FileSystemContext` manages VFS state; `ChatContext` manages messages and streaming. These are the primary state management layer.
- **AI Tools** (`src/lib/tools/`): `str-replace.ts` (text editor tool for creating/editing files) and `file-manager.ts` (rename/delete). These are the tools Claude calls during generation.
- **Provider** (`src/lib/provider.ts`): Two execution paths — real Anthropic API when `ANTHROPIC_API_KEY` is set, mock provider returning static components otherwise.

### Routing & Auth

- Next.js App Router with dynamic `[projectId]` routes
- JWT auth via `jose`, tokens in HTTP-only cookies (7-day expiry)
- `src/middleware.ts` protects API routes
- Server actions in `src/actions/` handle auth and project CRUD

### Database Schema (Prisma)

`User` (id, email, password) → has many → `Project` (id, name, userId, messages, data)

Messages and VFS state are serialized into the Project's `messages` and `data` fields.

## Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

## Tests

Tests are colocated in `__tests__/` directories next to source files. Use jsdom environment with React Testing Library.

## Environment Variables

- `ANTHROPIC_API_KEY` — optional; without it, the app uses mock responses
- `JWT_SECRET` — defaults to `"development-secret-key"` in dev
