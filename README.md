# ea24-platform-mcp

MCP server that exposes EaseAccess24 tools to Claude Desktop, Claude Code, or Cursor.

Calls the **platform** `/api/v1` API with a long-lived org API key (`ea24_sk_…`). The platform proxies to the crawler.

## Tools

| Tool | Description |
|---|---|
| `list_websites` | Paginated list of crawled websites for the API key’s org |
| `start_crawl` | Trigger a new accessibility crawl |
| `get_website_status` | Status, scores, and totals for a website by UUID |

## Prerequisites

- Node.js 20+
- pnpm
- Platform running (typically `http://localhost:3000`) with org API keys enabled
- Crawler reachable from the platform
- An org API key from **Organisation → API keys** in the dashboard

## Setup

```bash
pnpm install
cp .env.example .env
# Set EA24_API_KEY=ea24_sk_…
pnpm build
```

### Creating an API key

1. Sign in to the platform dashboard.
2. Open **Organisation** settings.
3. Under **API keys**, create a key and copy the secret once.
4. Paste into `.env` as `EA24_API_KEY`.

## Run

```bash
pnpm start   # node dist/index.js
pnpm dev     # tsx src/index.ts
```

stdout is reserved for MCP JSON-RPC — log with `console.error` only.

## MCP Inspector

```bash
pnpm build
export EA24_PLATFORM_API_URL=http://localhost:3000
export EA24_API_KEY=ea24_sk_…
npx @modelcontextprotocol/inspector node dist/index.js
```

## Claude Desktop / Cursor

```json
{
  "mcpServers": {
    "ea24": {
      "command": "node",
      "args": [
        "/absolute/path/to/ea24-platform-mcp/dist/index.js"
      ],
      "env": {
        "EA24_PLATFORM_API_URL": "http://localhost:3000",
        "EA24_API_KEY": "ea24_sk_…"
      }
    }
  }
}
```

## Claude Code (CLI)

```bash
claude mcp add ea24 --scope user \
  -e EA24_PLATFORM_API_URL=http://localhost:3000 \
  -e EA24_API_KEY='ea24_sk_…' \
  -- node /absolute/path/to/ea24-platform-mcp/dist/index.js
```

## Env

| Variable | Required | Default | Description |
|---|---|---|---|
| `EA24_PLATFORM_API_URL` | No | `http://localhost:3000` | Platform base URL |
| `EA24_API_KEY` | Yes | — | Org API key (`ea24_sk_…`) |
