# AGENTS.md

Practical guidance for humans and coding agents working in this repository.

## Repository overview

- This repo currently contains minimal content (primarily Markdown).
- Prefer **small, focused changes** with clear explanations in commit/PR descriptions.

## Working agreements

- **Do not push** or rewrite history from automated environments unless explicitly requested.
- **Avoid interactive commands** (anything that waits for user input).
- **Keep changes deterministic** (no generated timestamps or machine-specific paths in docs).

## Editing standards (Markdown)

- Use **clear headings**, short paragraphs, and bullet lists.
- Prefer **relative links** to files in this repo.
- Keep line lengths reasonable (aim ~100 chars) when it improves readability.
- Use fenced code blocks with an explicit language when applicable:

```bash
echo "example"
```

## What to update when making documentation changes

- **README**: only for top-level, user-facing project information.
- **AGENTS.md**: contributor/agent workflows and repo conventions.
- Add additional docs under a `docs/` folder if the content grows beyond a page.

## Validation checklist (docs-only changes)

- Ensure Markdown renders properly (headings, lists, code fences).
- Check links are correct and relative paths exist.
- Run `git diff` and confirm no accidental whitespace-only churn.

## If/when code is added

When this repo gains a build/test toolchain, extend this file with:

- **Setup** steps (language/runtime versions, package manager commands)
- **Common commands** (`lint`, `test`, `build`)
- **Project structure** notes (where to add new modules, tests, docs)
- **Style rules** (formatter, linter, naming conventions)

