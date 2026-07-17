# ea24-platform-mcp

MCP server that exposes EaseAccess24 crawler tools to Claude Desktop, Claude Code, or Cursor.

Talks directly to the local crawler HTTP API with a Clerk Bearer token (same auth pattern as the platform).

## Tools

| Tool | Description |
|---|---|
| `list_websites` | Paginated list of crawled websites (status, scores, issue counts) |
| `start_crawl` | Trigger a new accessibility crawl |
| `get_website_status` | Status, scores, and totals for a website by UUID |

## Prerequisites

- Node.js 20+
- pnpm
- Local crawler running (typically `http://localhost:5001`)
- A Clerk JWT that the crawler accepts (`Authorization: Bearer …`)

## Setup

```bash
pnpm install
cp .env.example .env
# Edit .env — set EA24_ACCESS_TOKEN
pnpm build
```

### Getting a Clerk token (local spike)

1. Sign in to the platform dashboard in the browser.
2. Open DevTools → Network, find an authenticated API call.
3. Copy the `Authorization: Bearer <token>` value into `EA24_ACCESS_TOKEN`.

Tokens expire; refresh when calls return 401.

## Run

```bash
# Production-style (built)
pnpm start

# Dev (tsx, no build)
pnpm dev
```

stdout is reserved for MCP JSON-RPC — do not `console.log`. Logs go to stderr.

## MCP Inspector (smoke test)

With crawler up and `.env` loaded:

```bash
pnpm build
npx @modelcontextprotocol/inspector node dist/index.js
```

Set env in the Inspector UI or export vars before launching:

```bash
export EA24_CRAWLER_API_URL=http://localhost:5001
export EA24_ACCESS_TOKEN=eyJ...
npx @modelcontextprotocol/inspector node dist/index.js
```

Call `list_websites` first, then `start_crawl` / `get_website_status`.

## Claude Desktop / Cursor config

Point at the built entry and pass env:

```json
{
  "mcpServers": {
    "ea24": {
      "command": "node",
      "args": [
        "/absolute/path/to/ea24-platform-mcp/dist/index.js"
      ],
      "env": {
        "EA24_CRAWLER_API_URL": "http://localhost:5001",
        "EA24_ACCESS_TOKEN": "your-clerk-jwt"
      }
    }
  }
}
```

Replace the path with your machine’s absolute path to this repo’s `dist/index.js`.

## Env

| Variable | Required | Default | Description |
|---|---|---|---|
| `EA24_CRAWLER_API_URL` | No | `http://localhost:5001` | Crawler base URL |
| `EA24_ACCESS_TOKEN` | Yes | — | Clerk JWT for crawler APIs |
