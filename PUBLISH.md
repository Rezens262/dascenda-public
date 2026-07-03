# Publishing this repo to GitHub

This folder is a complete, public-facing repo. It's already `git init`'d with an
initial commit, so you only need to create the GitHub repo and push.

## Fastest — GitHub CLI (`gh`)

From inside this folder:

```bash
cd "gitpub/dascenda"

# Publish under your personal account:
gh repo create dascenda --public --source=. --remote=origin --push \
  --description "Your AI SEO engineer — finds the fix, and ships it."

# …or under the dascenda org instead:
gh repo create dascenda/dascenda --public --source=. --remote=origin --push \
  --description "Your AI SEO engineer — finds the fix, and ships it."
```

That creates the repo and pushes `main` in one shot. Done.

## Manual — plain git

1. Create an empty repo on github.com (no README/license — this folder has them).
2. Then:

```bash
cd "gitpub/dascenda"
git branch -M main
git remote add origin https://github.com/<you>/dascenda.git
git push -u origin main
```

## After it's live

- Add topics on the repo page: `seo`, `ai`, `nextjs`, `vscode-extension`, `mcp`, `search-console`.
- Set the repo **website** field to `https://dascenda.com`.
- Pin it on your GitHub profile.

## Everything in this repo

| Path | What |
|---|---|
| `README.md` | The public landing page — what Dascenda is + all links |
| `docs/how-it-works.md` | The Find → Fix → Ship → Measure loop |
| `docs/api.md` | REST API reference (endpoints, pricing, examples) |
| `docs/mcp.md` | Using Dascenda from Claude / any MCP client |
| `docs/extension.md` | The VS Code / Cursor extension |
| `media/logo.png`, `media/logo.svg` | Brand mark |

## Every live link (single place to access all data)

- Website — https://dascenda.com
- Free scan — https://dascenda.com/scan
- Developers / API — https://dascenda.com/developers
- API endpoint — https://dascenda.com/api/v1/audit
- MCP endpoint — https://dascenda.com/api/mcp
- Editor extension (Open VSX) — https://open-vsx.org/extension/dascenda/dascenda
- Extension .vsix — https://dascenda.com/downloads/dascenda.vsix
- Claude plugin (.mcpb) — https://dascenda.com/downloads/dascenda.mcpb
- Investor page (private, share by link — **not linked from README on purpose**) — https://dascenda.com/investors

> Note: I intentionally kept the `/investors` page **out of the public README** — it's
> `noindex` and meant to be shared privately by link. It's listed here so you have it,
> not so it's broadcast.
