# Dascenda API

Programmatic access to the same audit engine that powers dascenda.com.
**Paid, metered per call.** Get an API key and top up a prepaid balance at
[dascenda.com/developers](https://dascenda.com/developers).

## Authentication

Pass your key as a Bearer token (or `X-Api-Key` header):

```
Authorization: Bearer YOUR_API_KEY
```

Keys are shown **once** at creation — store it somewhere safe. You can name and
revoke keys from the developer console.

## Endpoint

```
GET  https://dascenda.com/api/v1/audit?url=<site>&model=<inspector|detective>
POST https://dascenda.com/api/v1/audit      { "url": "...", "model": "..." }
```

| Param | Required | Default | Notes |
|---|---|---|---|
| `url` | yes | — | The website to audit, e.g. `example.com` |
| `model` | no | `inspector` | `inspector` or `detective` |

## Models & pricing

| Model | Price / call | Output |
|---|---|---|
| `inspector` | **$0.02** | Score + prioritized list of issues |
| `detective` | **$0.20** | Deeper crawl (up to ~20 pages) + an AI-written homepage fix |

You spend a prepaid balance, Claude-style. If **detective** can't produce a fix,
the $0.18 premium is refunded automatically — you only pay inspector price when you
get inspector-level output. Failed audits (unreadable site, crash) are refunded in full.

## Example

```bash
curl "https://dascenda.com/api/v1/audit?url=example.com&model=detective" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

```json
{
  "model": "detective 1.0.0",
  "host": "example.com",
  "url": "https://example.com",
  "score": 64,
  "issues": [
    "Missing meta description on the homepage",
    "Title is longer than Google will show",
    "No structured data for AI search"
  ],
  "suggestion": {
    "title": "Example — Handmade Leather Goods, Shipped Worldwide",
    "meta_description": "Small-batch leather bags and wallets, made to order..."
  },
  "report": "https://dascenda.com/scan/example.com",
  "credits_remaining_usd": 4.80
}
```

The remaining balance is also returned in the `X-Dascenda-Balance` response header.

## Status codes

| Code | Meaning |
|---|---|
| `200` | Audit ran |
| `400` | Missing or invalid `url` |
| `401` | Missing or invalid API key |
| `402` | Insufficient credits — top up at /developers |
| `422` | Site couldn't be read (blocks crawlers or JS-only render) — refunded |
| `429` | Rate limited — slow down |

CORS is open (`*`) so you can call it from the browser, but **never ship your key
in client-side code** — proxy through your backend.
