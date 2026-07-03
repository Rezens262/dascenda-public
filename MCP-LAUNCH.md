# MCP launch checklist

Everything you need to list Dascenda's MCP server across the registries.
Copy-paste as you go. Tick them off.

## Reusable assets (paste these everywhere)

| Field | Value |
|---|---|
| **Name** | Dascenda (SEO) |
| **One-liner** | SEO-audit any website from Claude — growth score, top issues, and AI-written fixes. |
| **Repo** | https://github.com/Rezens262/dascenda-public |
| **Hosted server (remote)** | https://dascenda.com/api/mcp  *(Streamable HTTP)* |
| **Auth** | `Authorization: Bearer <API key>` — keys at https://dascenda.com/developers |
| **Tool** | `audit_website(url, model)` — model = inspector ($0.02) or detective ($0.20) |
| **Claude Desktop bundle** | https://dascenda.com/downloads/dascenda.mcpb |
| **Homepage** | https://dascenda.com/developers |
| **Category / tags** | SEO, Marketing, Web, Analytics |

**Long description (for forms that allow it):**
> Dascenda is an AI SEO engine. Its MCP server exposes one tool, `audit_website`, so
> Claude (or any MCP client) can audit any URL and return a growth score (0–100), the
> top on-page issues, and — with the detective model — an AI-written homepage fix.
> Metered per call against a prepaid balance: inspector $0.02, detective $0.20.
> Available as a hosted remote server, a one-click Claude Desktop extension (.mcpb),
> or a local stdio server.

---

## The registries (in priority order)

### 1. Official MCP Registry — `registry.modelcontextprotocol.io`
The canonical one; many clients read from it. Uses `server.json` (already in this repo root)
with the GitHub namespace `io.github.rezens262/dascenda-mcp` (auto-verified via GitHub — no DNS needed).
Publish with the official `mcp-publisher` CLI (it's a binary, **not** an npm package):
```bash
# from the repo root (where server.json lives)
brew install mcp-publisher      # macOS/Linux
mcp-publisher login github      # opens browser; verifies the io.github.rezens262 namespace
mcp-publisher publish           # validates + publishes ./server.json
```
`server.json` is already written, so you can skip `mcp-publisher init`.
Docs: https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/cli/commands.md

### 2. Smithery — `smithery.ai`
Connect the GitHub repo; `smithery.yaml` (in repo root) tells it how to run.
→ https://smithery.ai/new  → point at `Rezens262/dascenda-public`.

### 3. Glama — `glama.ai/mcp/servers`
Auto-indexes public GitHub repos with an MCP server. Once the repo is public it should
appear; claim/expedite here:
→ https://glama.ai/mcp/servers  (Add server → paste repo URL)

### 4. PulseMCP — `pulsemcp.com`
Submit via their form:
→ https://www.pulsemcp.com/submit

### 5. mcp.so — `mcp.so`
Submit:
→ https://mcp.so/submit  (paste repo URL + the one-liner + tags)

### 6. awesome-mcp-servers (GitHub) — a PR, high-traffic list
Fork `punkpeye/awesome-mcp-servers`, add one line under a relevant category
(e.g. **Marketing** / **Search**), open a PR:
```md
- [Dascenda](https://github.com/Rezens262/dascenda-public) 🌐 ☁️ — SEO-audit any website: growth score, top issues, and AI-written fixes.
```
(🌐 = uses the web/an API · ☁️ = cloud/hosted service — match the legend at the top of that README.)
→ https://github.com/punkpeye/awesome-mcp-servers

### 7. mcpservers.org — GitHub PR
Community directory, PR-based:
→ https://github.com/wong2/awesome-mcp-servers  (and https://mcpservers.org)

### 8. Cursor / Cline directories
- Cursor MCP directory: https://cursor.directory/mcp  (submit)
- Cline marketplace: PR to https://github.com/cline/mcp-marketplace

---

## Two things that need YOUR account (I can't do these for you)
1. **Publishing** to the official registry / npm — needs your GitHub/npm login at the prompt.
   (The hosted remote server works without npm, so npm publish is optional.)
2. **The submission forms** (Smithery, PulseMCP, mcp.so) — need you signed in.

Everything else — `server.json`, `smithery.yaml`, the server code, the blurbs — is done
and in this repo.

## Suggested order for one sitting (~30 min)
1. Official registry (publish `server.json`) → 2. Smithery (connect repo) →
3. awesome-mcp-servers PR → 4. Glama → 5. PulseMCP → 6. mcp.so → 7. Cursor/Cline.
