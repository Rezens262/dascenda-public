# dascenda-mcp

An **MCP (Model Context Protocol)** server that lets Claude — or any MCP client —
SEO-audit any website: growth score, top on-page issues, and (with the detective
model) an AI-written homepage fix.

One tool: **`audit_website(url, model)`**.

Get an API key + credits at **[dascenda.com/developers](https://dascenda.com/developers)**.
Metered per call: `inspector` $0.02, `detective` $0.20.

## Three ways to run it

### 1. Hosted (remote) — no install
Point any MCP client at the hosted Streamable-HTTP server:

```
https://dascenda.com/api/mcp
```
Auth: `Authorization: Bearer YOUR_API_KEY`

### 2. Claude Desktop (one click)
Install the bundle: **[dascenda.mcpb](https://dascenda.com/downloads/dascenda.mcpb)** →
open with Claude Desktop → paste your API key.

### 3. stdio (local, this repo)
```bash
DASCENDA_API_KEY=sk_your_key node index.mjs
```
Or wire it into a client's config:
```json
{
  "mcpServers": {
    "dascenda": {
      "command": "node",
      "args": ["/path/to/dascenda-public/mcp-server/index.mjs"],
      "env": { "DASCENDA_API_KEY": "sk_your_key" }
    }
  }
}
```

Zero dependencies. The key is read from the environment and never stored.
