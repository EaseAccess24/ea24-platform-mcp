import { McpServer } from "@modelcontextprotocol/server";
import { createPlatformClient } from "./client/crawler.js";
import { createHttpClient } from "./client/http.js";
import type { Env } from "./env.js";
import { registerAllTools } from "./tools/index.js";

export function createServer(env: Env): McpServer {
  const http = createHttpClient(env);
  const platform = createPlatformClient(http);

  const server = new McpServer({
    name: "ea24-platform-mcp",
    version: "0.1.0",
  });

  registerAllTools(server, platform);
  return server;
}
