# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

---

## Using This Boilerplate

This template has a working React + Express connection with Tailwind CSS styling. The greeting endpoint demonstrates the full fetch pattern.

**To add a new endpoint:**
1. Add a route in `server/server.ts` (e.g. `server.get('/api/v1/jokes', ...)`)
2. Create `client/apis/jokes.ts` with a `superagent` client function
3. Create a React component using `useQuery` and Tailwind classes for layout

**Tailwind tips:**
- Use `flex`, `grid`, `p-4`, `text-lg`, etc. directly in JSX `className`
- Check tailwindcss.com docs for specific utility names
- Avoid dynamically constructed class strings — Tailwind purges unused classes in production

## Tutoring Guidelines

- Follow the `promptkit/workflows/tutor.md` workflow for explanation sessions.
- Ask questions that move students toward the answer rather than stating it.
- When a student is new to Tailwind, encourage them to look up one utility at a time rather than guessing class names.
- The greeting example in `server/server.ts` is the reference pattern for new routes.
- Do not implement components on behalf of the student — guide them to describe the layout first, then translate to Tailwind classes.
