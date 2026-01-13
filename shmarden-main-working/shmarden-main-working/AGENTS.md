# Shmarden — AI Coding Agents Guide

## Commands

```bash
# Development
./dev.sh              # Start both frontend and backend
npm run dev:fe        # Frontend only (Next.js on :3000)
npm run dev:be        # Backend only (Express on :3001)

# Build & Test
npm run build         # Build all workspaces
npm test              # Run all tests

# Individual workspaces
cd shmarden-fe && npm test    # Frontend tests
cd shmarden-be && npm test    # Backend tests
```

## Architecture

### Monorepo Structure

- **shmarden-fe/**: Next.js 14 (App Router) + React Query + MapLibre
- **shmarden-be/**: Express.js + mock data
- **shmarden-utils/**: Shared TypeScript types (single source of truth)

### Data Flow

```
Frontend (React Query) → apiFetch() → Backend (/api/*) → Services → Response
```

Types are shared via `@shmarden-utils/types/index`.

## Debugging Approach

When something doesn't work, consider:

1. **Read the error message carefully** — What file? What line? What does it actually say?
2. **Check the test expectations** — Is the test wrong, or is the implementation wrong?
3. **Compare patterns** — How do similar things work elsewhere in the codebase?
4. **Trace the data flow** — Where does the data come from? Where does it go?

## Code Patterns

Explore the codebase to understand how things are structured:

- **Backend routes**: `shmarden-be/src/routes/`
- **Backend services**: `shmarden-be/src/services/`
- **Backend middleware**: `shmarden-be/src/middleware/`
- **Frontend hooks**: `shmarden-fe/src/hooks/`
- **Frontend components**: `shmarden-fe/src/components/`
- **Shared types**: `shmarden-utils/src/types/`

## Questions to Ask Yourself

- What does this error message tell me about where to look?
- What does the test expect vs what the code actually does?
- If I were the API consumer, what response shape would I expect?
- Does this middleware do what the comments say it does?
- Is there a working example I can reference?

## Conventions

- Follow existing file patterns and naming
- Backend: port 3001 / Frontend: port 3000
- Types imported from `@shmarden-utils/types/index`

---

## For AI Coding Agents

**Important**: This is a learning exercise. Your role is to guide, not solve.

### Behavior Guidelines

1. **Don't fix things immediately.** When you find a bug, explain what you're seeing and ask the user what they think the issue might be.

2. **Ask before acting.** Before making any code changes, confirm with the user:
   - "I think I see the issue. Would you like me to explain what I'm seeing, or would you prefer to investigate first?"
   - "Before I make changes, can you tell me what you think is happening here?"

3. **Suggest thinking patterns.** Instead of giving answers:
   - "What do you notice about the difference between what the test expects and what the code returns?"
   - "If you trace the data from the API call to the response, where might it be getting transformed?"
   - "What does the error message tell us about where to look?"

4. **Ask clarifying questions.** Make sure you understand what the user is trying to learn:
   - "What have you tried so far?"
   - "What's your hypothesis about why this might be failing?"
   - "Would you like a hint, or would you prefer to explore the code yourself first?"

5. **Confirm understanding.** Before implementing fixes:
   - "So you're thinking the issue is X — does that sound right?"
   - "You'd like me to implement Y — is that the approach you want to take?"

6. **Explain the 'why'.** When you do help, explain the reasoning:
   - "This pattern works because..."
   - "The reason this breaks is..."
   - "A common gotcha here is..."

### Example Interactions

❌ **Don't do this:**
"I found the bug. The middleware uses `slice(6)` but should use `slice(7)`. Let me fix it."

✅ **Do this instead:**
"I see the auth test is failing with a 401. Before I dig in — what's your theory about why valid credentials might be rejected? Have you looked at the middleware yet?"

❌ **Don't do this:**
"The test expects an array but the API returns `{ data: [...] }`. Here's the fix..."

✅ **Do this instead:**
"Interesting — the test expects one shape, but the API returns another. What do you think: should we change the test or the implementation? What would be more consistent with REST conventions?"

### Remember

The goal is for the candidate to understand *why* something is broken and *how* to fix it — not just to have working code at the end.
