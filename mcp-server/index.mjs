#!/usr/bin/env node
// Dascenda — stdio MCP server, bundled into the Claude Desktop Extension (.mcpb).
// No dependencies. Reads the API key from env (set via the extension's config prompt)
// and calls the Dascenda REST API. Exposes one tool: audit_website.

const API = "https://dascenda.com/api/v1/audit";
const KEY = process.env.DASCENDA_API_KEY || "";
const SERVER = { name: "dascenda", version: "1.0.0" };

const TOOLS = [
  {
    name: "audit_website",
    description:
      "Run an SEO audit on any website URL. Returns a growth score (0–100), the top on-page issues, and (with the detective model) an AI-written homepage fix. Use whenever the user asks about a site's SEO.",
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Website to audit, e.g. https://example.com" },
        model: {
          type: "string",
          enum: ["inspector", "detective"],
          description: "inspector ($0.02, fast) or detective ($0.20, deeper + AI fix). Default inspector.",
        },
      },
      required: ["url"],
    },
  },
];

const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
const ok = (id, result) => ({ jsonrpc: "2.0", id, result });
const rpcErr = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });
const toolText = (t, isError = false) => ({ content: [{ type: "text", text: t }], isError });

async function handle(msg) {
  const { id, method, params } = msg;
  if (method === "initialize")
    return ok(id, {
      protocolVersion: params?.protocolVersion || "2025-06-18",
      capabilities: { tools: {} },
      serverInfo: SERVER,
      instructions: "Call audit_website with a URL to SEO-audit any site.",
    });
  if (method === "tools/list") return ok(id, { tools: TOOLS });
  if (method === "ping") return ok(id, {});
  if (method === "tools/call") {
    if (params?.name !== "audit_website") return rpcErr(id, -32602, `Unknown tool: ${params?.name}`);
    const a = params?.arguments || {};
    if (!KEY)
      return ok(id, toolText("No Dascenda API key set. Open the extension settings and paste your key (get one at https://dascenda.com/developers).", true));
    if (!a.url) return ok(id, toolText("Please provide a `url`.", true));
    try {
      const u = new URL(API);
      u.searchParams.set("url", String(a.url));
      u.searchParams.set("model", a.model === "detective" ? "detective" : "inspector");
      const r = await fetch(u, { headers: { Authorization: "Bearer " + KEY } });
      const d = await r.json();
      if (!r.ok) return ok(id, toolText(d.error || `Audit failed (${r.status}).`, true));
      const text = [
        `SEO audit — ${d.host}  (${d.model})`,
        `Growth score: ${d.score}/100`,
        d.issues?.length ? `Issues:\n${d.issues.map((i) => "• " + i).join("\n")}` : "No major on-page issues found.",
        d.suggestion ? `Suggested homepage:\n• Title: ${d.suggestion.title}\n• Meta: ${d.suggestion.metaDescription}` : "",
        `Full report & fixes: ${d.report}`,
        d.credits_remaining_usd != null ? `Credits left: $${Number(d.credits_remaining_usd).toFixed(2)}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");
      return ok(id, toolText(text));
    } catch (e) {
      return ok(id, toolText("Request failed: " + (e?.message || e), true));
    }
  }
  if (id === undefined || id === null) return null; // notification
  return rpcErr(id, -32601, `Method not found: ${method}`);
}

let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", async (chunk) => {
  buf += chunk;
  let idx;
  while ((idx = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, idx).trim();
    buf = buf.slice(idx + 1);
    if (!line) continue;
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      continue;
    }
    const res = await handle(msg);
    if (res !== null) send(res);
  }
});

process.stdin.on("end", () => process.exit(0));
