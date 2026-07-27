#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { loadEnv } from "./env.js";
import { createServer } from "./server.js";

async function main() {
  const env = loadEnv();
  const server = createServer(env);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(
    `ea24-platform-mcp connected (platform: ${env.platformApiUrl})`,
  );
}

main().catch((error) => {
  console.error("Fatal:", error);
  process.exit(1);
});
