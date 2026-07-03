# Dascenda + Claude (MCP)

Dascenda implements the **Model Context Protocol (MCP)**, so Claude — and any
MCP-capable client — can audit websites directly in a conversation.

## Option A — Claude Desktop (one click)

1. Download the extension bundle: **[dascenda.mcpb](https://dascenda.com/downloads/dascenda.mcpb)**
2. Open it with Claude Desktop (Settings → Extensions → install from file).
3. Paste your Dascenda API key when prompted (get one at [dascenda.com/developers](https://dascenda.com/developers)).

Then just ask: *"Audit example.com and tell me the top fix."*

## Option B — any MCP client (Streamable HTTP)

Point your client at the hosted MCP server:

```
https://dascenda.com/api/mcp
```

- Transport: Streamable HTTP (JSON-RPC 2.0)
- Auth: `Authorization: Bearer YOUR_API_KEY`
- Server: `dascenda` v1.0.0

### Tool

**`audit_website`**

| Argument | Type | Notes |
|---|---|---|
| `url` | string | The website to audit, e.g. `https://example.com` |
| `model` | string | `inspector` ($0.02, fast) or `detective` ($0.20, deeper + AI fix). Default `inspector`. |

Calls are metered against your prepaid balance exactly like the [REST API](api.md) —
same pricing, same automatic refunds.
