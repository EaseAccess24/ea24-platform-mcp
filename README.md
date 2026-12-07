# ea24-platform-mcp

MCP server for EaseAccess24. Exposes crawl, pages, issues, alt-text, schedules, and credits to Claude Desktop, Claude Code, or Cursor.

Uses a long-lived org API key (`ea24_sk_…`) against the platform `/api/v1` API. No Clerk JWT required.

This package is a **local stdio** process started by Claude / Cursor via `npx`. It is **not** deployed to Vercel (or any HTTP host). Point `EA24_PLATFORM_API_URL` at the platform environment you want to call.

## Quick start (no clone)

1. In the EaseAccess24 dashboard: **Settings → AI assistant → Create key**. Copy the secret once.
2. Point Claude at the MCP via `npx` (Node.js 20+):

**Claude Desktop / Cursor** — add to MCP config (dev example):

```json
{
  "mcpServers": {
    "ea24": {
      "command": "npx",
      "args": ["-y", "github:EaseAccess24/ea24-platform-mcp"],
      "env": {
        "EA24_PLATFORM_API_URL": "https://dev.easeaccess24.com",
        "EA24_API_KEY": "ea24_sk_…"
      }
    }
  }
}
```

Replace `EA24_PLATFORM_API_URL` with your platform origin (same host as the dashboard / `NEXT_PUBLIC_APP_URL`). Create the API key on **that same** environment.

**Claude Code (CLI)** — prod example:

```bash
claude mcp add ea24 --scope user \
  -e EA24_PLATFORM_API_URL=https://app.easeaccess24.com \
  -e EA24_API_KEY='ea24_sk_…' \
  -- npx -y github:EaseAccess24/ea24-platform-mcp
```

Rotate a compromised key in the dashboard with **Rotate** (old secret stops working; copy the new secret once).

## Platform URL

| Environment | `EA24_PLATFORM_API_URL` |
| ----------- | ----------------------- |
| Local       | `http://localhost:3000` |
| Dev         | `https://dev.easeaccess24.com` |
| Prod        | `https://app.easeaccess24.com` |

On each **deployed** platform (dev/prod), set hosting env `NEXT_PUBLIC_APP_URL` to that same origin so the AI assistant “Connect Claude” copy-paste JSON shows the correct `EA24_PLATFORM_API_URL`. Redeploy after changing `NEXT_PUBLIC_*` (baked at build time). Local platform `.env` can stay `http://localhost:3000`.

The crawler is reached by the platform; MCP never talks to the crawler directly.

## Tools

| Tool                  | Description                                              |
| --------------------- | -------------------------------------------------------- |
| `list_websites`       | Paginated list of crawled websites for the API key’s org |
| `add_website`         | Add a domain; `environment: "sandbox"` for dev, staging or local sites, including localhost, 127.0.0.1 and .local, .localhost or .test hosts (free, never scanned, returns the sandbox key). Every call the API key is allowed to make is recorded in the MCP activity log (`GET /api/v1/activity`), including ones refused for the domain, with the error they got |
| `start_crawl`         | Trigger a new accessibility crawl                        |
| `get_website_status`  | Status, scores, and totals for a website by UUID         |
| `list_pages`          | Paginated pages for a website (IDs for issues/report)    |
| `get_page_issues`     | Accessibility issues / fix payloads for a page           |
| `get_page_report`     | Detail axe report for a page                             |
| `scan_single_page`    | One-off scan of a single URL                             |
| `get_credits`         | Credit balance for the API key’s organisation            |
| `update_page_issue`   | Create/update a remediation fix for a page issue         |
| `bulk_update_issues`  | Bulk create/update page issue fixes                      |
| `list_alt_texts`      | List images / alt-text rows for a domain                 |
| `generate_alt_text`   | Start AI alt-text generation (returns runId)             |
| `get_alt_text_status` | Poll alt-text generation job status                      |
| `update_alt_text`     | Apply or clear alt text for an image                     |
| `list_schedules`      | List recurring crawl schedules                           |
| `create_schedule`     | Create/update a daily crawl schedule                     |
| `delete_schedule`     | Delete a crawl schedule by id                            |

## Develop from a clone

```bash
pnpm install
cp .env.example .env
# Set EA24_API_KEY=ea24_sk_…
pnpm build   # required after tool changes — Inspector runs dist/
pnpm start   # node dist/index.js
pnpm dev     # tsx src/index.ts (no dist needed)
```

stdout is reserved for MCP JSON-RPC — log with `console.error` only.

### MCP Inspector

Always rebuild before pointing Inspector at `dist`:

```bash
pnpm build
export EA24_PLATFORM_API_URL=http://localhost:3000
export EA24_API_KEY=ea24_sk_…
npx @modelcontextprotocol/inspector@latest node dist/index.js
```

Pin `@1.0.1` instead of `@latest` if you prefer the older Inspector UI.

## Env

| Variable                | Required | Default                 | Description               |
| ----------------------- | -------- | ----------------------- | ------------------------- |
| `EA24_PLATFORM_API_URL` | No       | `http://localhost:3000` | Platform base URL         |
| `EA24_API_KEY`          | Yes      | —                       | Org API key (`ea24_sk_…`) |

## Troubleshooting

| Symptom                   | Likely cause                                             |
| ------------------------- | -------------------------------------------------------- |
| Only 3 tools in Inspector | Stale `dist/` — run `pnpm build` then restart            |
| `401`                     | Bad/revoked key, or wrong `EA24_API_KEY`                 |
| `403`                     | Key missing required scope (defaults include all scopes) |
| `429`                     | Rate limit: 120 requests per API key per 60 seconds      |
| `npx` fails to start      | Need Node 20+; private GitHub may need auth for the repo |

## Rate limits

Platform `/api/v1` enforces **120 requests / 60 seconds** per API key. Exceeding returns HTTP 429.
