import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerGetCredits(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "get_credits",
    {
      description:
        "Get credit balance for the organisation tied to the API key (available, reserved, plan allotment).",
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const data = await platform.getCredits();
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
