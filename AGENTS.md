@promptkit/

# AGENTS.md

## Project Overview

boilerplate-react-api-tw is a starter template for React + Express projects with Tailwind CSS. Identical to `boilerplate-react-api` but with Tailwind utility classes pre-configured for styling. No database included.

**Key Technologies:**
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, TanStack Query (React Query), `superagent`
- **Backend**: Node.js, Express.js, TypeScript, CORS middleware
- **Testing**: Vitest
- **Linting/Formatting**: ESLint, Prettier

**Architecture:**
- `client/`: React SPA
- `server/`: Express backend — `server/server.ts` has a working `/api/v1/greeting` endpoint and CORS
- No database; no Knex
- API base path: `/api/v1`

## Building and Running

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start client (`http://localhost:5173`) and server (`http://localhost:3000`) |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm test -- --run` | Run all tests once |
| `npm run lint` | Check code with ESLint |
| `npm run format` | Format code with Prettier |

**Important:** Always use `npm run dev`. Opening `index.html` directly won't load TypeScript.

## Development Conventions

- **Styling**: Tailwind CSS utility classes. Config in `tailwind.config.js`.
- **API calls**: `superagent` in `client/apis/`; wrap with TanStack Query in components.
- **CORS**: Server uses `cors('*')` — suitable for local dev only.

## Architecture Decisions

- **Tailwind over plain CSS**: Use utility classes directly in JSX. No custom stylesheet needed for most UI work.
- **CORS enabled**: Same pattern as `boilerplate-react-api` — explicit CORS instead of Vite proxy.
- **No database**: In-memory data only. Add Knex + SQLite if persistence is needed.
- **Working greeting example**: Demonstrates the full client-server fetch pattern.

## Key Conventions

- Add new routes in `server/server.ts` or extract to a routes file.
- Add API client functions in `client/apis/`.
- Use Tailwind classes in JSX; avoid inline styles.
- **Note:** This template uses strict ESLint and Prettier rules. Follow them exactly.

## Potential Pitfalls

- **Tailwind purge**: Dynamically constructed class strings won't be included in production builds — always use complete class names.
- **No database**: Add Knex + SQLite manually or switch to a fullstack boilerplate if persistence is needed.
- **CORS `'*'` in production**: Restrict origins before deploying.

## Related Documentation

- [AGENTS.md](AGENTS.md): Shared AI context file — source of truth for all agent briefings.
- [CLAUDE.md](CLAUDE.md): Claude Code context (imports AGENTS.md; may include tutoring guidelines if used in educational settings).
- [GEMINI.md](GEMINI.md): Gemini AI context (self-contained copy of this file's content).

## PromptKit Quick Reference
- Review the available artefacts when the student requests them:
  - Protocol: `promptkit/protocols/setup.md` — instructions for updating these CLI briefings.
  - Workflow: `promptkit/workflows/tutor.md` — guide for tutoring/explanation sessions.
  - Workflow: `promptkit/workflows/reflect.md` — guide for documenting outcomes and next steps.
- Student notes live in `promptkit/notes/`; The table in `progress-journal.md` is main place to update with reflections. Instructor Activities are in `promptkit/activities/` (read-only).
- When new workflows arrives, expect additional files under `promptkit/workflows/`.
