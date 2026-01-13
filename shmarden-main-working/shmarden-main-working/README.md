# shmarden

Parcel viewer with map and chat.

## Setup

### Pick a coding agent / Installing Amp Code
Before you get started, be sure your agent (if you're working with one) is available and able to run in this repo.

If you don't have a preference, [Amp Code](https://ampcode.com) has a strong free agent.

if on mac or linux, recommendation is going via cli.
```bash
curl -fsSL https://ampcode.com/install.sh | bash
```

if you're on a windows machine, recommendation is via IDE.

From their install site:
>Sign into ampcode.com/install and follow the instructions, or:
>- VS Code and Cursor (and other forks): Install the sourcegraph.amp extension from the VS Code Marketplace or Open VSX Registry.
>- JetBrains (IntelliJ, WebStorm, GoLand, etc.): Install the Amp CLI, then run amp --jetbrains.
>- Neovim: Install the Amp CLI and the Amp Neovim plugin, then run amp.


### local environment

These commands will get you up and running. the app uses hot reloading, so any changes you make will auto-update the app.
```bash
npm install
npm run dev
```

Backend: http://localhost:3000
Frontend: http://localhost:3001

## Your Tasks (50 minutes)

Complete as many as you can. Quality > quantity.

1. **Make the app render without error**: the app doesn't render correctly yet. research what's failing, why, and implement a robust fix.
2. **Fix the notes endpoint**: Adding notes to parcels returns 401
3. **Implement parcel history**: The history tab shows an error
4. **Spruce up the parcel details**: the parcel details view is a little boring. Add a chart or change the layout to make it more visually compelling
5. **Make tests pass**: `npm test` has failures. research the tests - what's going wrong? are these real failures of code or of the tests themselves?
6. **Make the build pass**: `npm run build` currently fails
7. **[Open-ended] styling**: What would you change about the style and layout of this app if you had a spare 3 hours? what about a spare day or two? 
8. **[Open-ended] architecture**: let's say we had to update this app to accomodate a collaboration space. How would you update the architecture

## Evaluation

- Does it build?
- Do tests pass?
- Code quality and taste
- Git commit hygiene

## Tips

- Read AGENTS.md
- Use your AI coding assistant
- Commit early and often
- Ask clarifying questions
