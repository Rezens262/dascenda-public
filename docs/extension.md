# Dascenda editor extension (VS Code / Cursor)

**Dascenda — SEO Moves.** Your AI SEO engineer, in the editor. Scan your project
before you deploy, get the fix written into your code, and ship it — inline or as a
Pull Request.

## Install

- **Extensions panel:** search *"Dascenda — SEO Moves"* and install.
- **Open VSX:** https://open-vsx.org/extension/dascenda/dascenda
- **Direct download:** https://dascenda.com/downloads/dascenda.vsix

## What it does

### Scan Project for SEO Issues
Walks every page in your repo — static `.html`/`.htm`, and Next.js `app/` &
`pages/` routes — and reads each page's current title, meta description, H1, and
structured data. It flags what's missing or weak:

- Missing or over-long page title
- Missing or over-long meta description
- Missing main heading (H1)
- No structured data (JSON-LD) for AI search / Google AI Overviews

The scan is **local, deterministic, and free** — no network, no account.

### Apply a fix
Pick an issue and Dascenda writes the exact title / description / H1 and applies it
to the file. You accept it as an inline diff, like a Cursor suggestion.

### Open a Pull Request
Don't even need the repo open locally — Dascenda can commit the fix to your GitHub
repo on a new branch and open a **Pull Request** for review. It never commits to your
default branch.

## Sign in

The scan is free. Writing and applying the exact fix uses your Dascenda account
(one-click sign-in from the sidebar) so it stays in sync with dascenda.com — the same
site, the same Moves, one source of truth.
