# WZD (`wzdsh`)

Terminal agent powered by the independent [`wzdlabs/wzd-skills`](https://github.com/wzdlabs/wzd-skills) repository, linked to [wzd.sh](https://wzd.sh).

## What it does

- **Syncs `wzdlabs/wzd-skills` independently** into `~/.wzd/skills` (or links directly to a local checkout with `wzdsh skills link <dir>` / `WZD_SKILLS_DIR`) without copying skills into this repo.
- **Runs any supported official AI model API** with keys stored in macOS Keychain or environment variables:
  - OpenRouter (`openrouter`)
  - Google Gemini Developer API (`gemini`)
  - Anthropic Messages API (`anthropic`)
  - OpenAI API (`openai`)
  - Custom / local OpenAI-compatible endpoints (`custom`)
- **Enforces WZD workspace boundaries and approval gates**:
  - Read and draft locally inside the active client workspace.
  - Refuses to write inside the shared `wzd-skills` directory.
  - Requires explicit `[y/N]` approval before executing shell commands.
- **Serves `https://wzd.sh`** statically from root `index.html` + `vercel.json`.

## Quick start

```bash
bun install
bun run build:cli
```

Connect a model API:

```bash
wzdsh models add openrouter
wzdsh models add gemini --model gemini-2.5-pro
wzdsh models add anthropic --model claude-sonnet-4-5
wzdsh models add openai --model gpt-5
wzdsh models list
wzdsh models use gemini
wzdsh models test --list
```

Sync or link the independent `wzd-skills` repository:

```bash
wzdsh skills sync
wzdsh skills list
wzdsh skills show wzd-scan

# Or point directly at an existing local clone:
wzdsh skills link /path/to/wzd-skills
```

Run the agent:

```bash
# Interactive session
wzdsh run

# Start with a specific skill pre-loaded
wzdsh run wzd-scan
wzdsh run wzd-email-audit "Audit example-brand.com" --profile anthropic

# Single-turn non-interactive run
wzdsh run wzd-meta-ads "Draft 3 angles from ./brief.md" --once
```

## Session commands

Inside `wzdsh run` / `wzdsh chat`:

- `/skills` — list available skills from `wzd-skills`
- `/use <skill>` — load a skill as active context
- `/unuse` — clear the active skill
- `/sync` — pull latest commits from `wzdlabs/wzd-skills`
- `/model [profile-id]` — inspect or switch AI model profiles mid-session
- `/usage` — show cumulative session token usage
- `/workspace` — show active workspace and skills directory
- `/clear` — reset conversation history
- `/help` / `/quit`

## Development

```bash
bun install
bun run typecheck
bun test
bun run build:cli
bun run build:binary
```
