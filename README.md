<div align="center">

<img src="media/logo.png" width="88" alt="Dascenda" />

# Dascenda

### Your AI SEO engineer — finds the fix, and ships it.

Dascenda audits any website, tells you the single highest-impact change in plain
English, writes the exact fix, and applies it — on the web, inside your editor
(VS Code / Cursor), or through Claude.

[**Try it free →**](https://dascenda.com)  ·  [Install the editor extension](#-editor-extension-vs-code--cursor)  ·  [Use the API](#-api)  ·  [Claude plugin](#-use-it-from-claude)

</div>

---

## What it does

Most SEO tools hand you fifty charts and leave. Dascenda does the opposite:

1. **Audit** — paste a URL. In ~2 minutes you get a clear score and a ranked list of what's actually hurting the site.
2. **One next move** — not a report. The single highest-impact change, in plain language, with the exact paste-ready text.
3. **Ship it** — apply the fix right in your editor, open a Pull Request to your repo, or publish the article — then watch it turn into real Google clicks via Search Console.

The loop is the product: **Find → Fix → Ship → Measure.**

---

## Three ways to use it

| Surface | For | Where |
|---|---|---|
| **Web app** | Anyone with a website | [dascenda.com](https://dascenda.com) — free scan, no account needed |
| **Editor extension** | Founders & devs who own their code | VS Code / Cursor — [Open VSX](https://open-vsx.org/extension/dascenda/dascenda) |
| **API + MCP** | Agencies, tools, agents | [dascenda.com/developers](https://dascenda.com/developers) |

---

## 🖥️ Editor extension (VS Code / Cursor)

The part nobody else has: SEO handled where you already work. Scan your project
before you deploy, get the fix written into your code, accept it inline like a
Cursor diff — or open a Pull Request straight to GitHub.

- **Scan Project for SEO Issues** — walks every page (`.html`, Next.js `app/` & `pages/`) and flags missing/weak titles, descriptions, H1s, and structured data. Local, deterministic, no account needed.
- **Apply a fix** — Dascenda writes the exact title/description/H1 and you accept the inline diff.
- **Open a PR** — commit the fix to your GitHub repo and open a Pull Request, without leaving the editor.

**Install:** search *"Dascenda — SEO Moves"* in the Extensions panel, or
grab it from [Open VSX](https://open-vsx.org/extension/dascenda/dascenda) ·
[direct .vsix](https://dascenda.com/downloads/dascenda.vsix).

---

## 🔌 API

Paid, metered per call — Claude-style, you spend a prepaid balance. Get a key and
top up at **[dascenda.com/developers](https://dascenda.com/developers)**.

| Model | Price / call | What you get |
|---|---|---|
| **Inspector** | `$0.02` | Fast audit — score + prioritized issues |
| **Detective** | `$0.20` | Deeper crawl + an AI-written homepage fix |

```bash
curl "https://dascenda.com/api/v1/audit?url=example.com&model=inspector" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

```json
{
  "model": "inspector 1.0.0",
  "host": "example.com",
  "url": "https://example.com",
  "score": 72,
  "issues": ["Missing meta description on the homepage", "..."],
  "report": "https://dascenda.com/scan/example.com",
  "credits_remaining_usd": 4.98
}
```

Your remaining balance also comes back in the `X-Dascenda-Balance` header. Detective
refunds the premium automatically if it can't produce a fix. Full reference in
[docs/api.md](docs/api.md).

> The **free** path is the website ([dascenda.com/scan](https://dascenda.com)) — the API is for programmatic/agency use.

---

## 🤖 Use it from Claude

Dascenda speaks **MCP (Model Context Protocol)**, so Claude (and any MCP client)
can audit sites directly.

- **Claude Desktop:** install the one-click extension — [dascenda.mcpb](https://dascenda.com/downloads/dascenda.mcpb) — and paste your API key.
- **Any MCP client:** point it at `https://dascenda.com/api/mcp` (Streamable HTTP). Tool: `audit_website(url, model)`.
- **Run it yourself:** the zero-dependency stdio server lives in [`mcp-server/`](mcp-server/) — registry-ready with [`server.json`](server.json) and [`smithery.yaml`](smithery.yaml).

Details in [docs/mcp.md](docs/mcp.md).

---

## How it works

A quick tour of the engine and the Find → Fix → Ship → Measure loop lives in
[docs/how-it-works.md](docs/how-it-works.md).

## Links

- 🌐 Website — https://dascenda.com
- 🧩 Editor extension — https://open-vsx.org/extension/dascenda/dascenda
- ⚙️ Developers / API — https://dascenda.com/developers
- 🤖 Claude plugin — https://dascenda.com/downloads/dascenda.mcpb

---

<div align="center">
<sub>© 2026 Dascenda · Built by Aram Atabekov · Portland of the East, Tashkent 🇺🇿</sub>
</div>
