# Skills

My agent skills, plus a list of other people's that I use.

- `skills/`: my own skills, one folder each with a `SKILL.md`. Edit them here, not in the installed copies.
- `sources.txt`: other people's skills, installed from their own repos.
- `install.mjs`: installs both for Claude, Codex, Cursor/Grok Build and Antigravity.

## Install or update

Needs Git and Node.js 22.20 or later. Run on each machine:

```
git pull && node install.mjs
```

Then start a new agent thread.

## Remove a skill

Delete its folder or its name in `sources.txt`, then run on each machine:

```
npx skills remove --global <name>
```
