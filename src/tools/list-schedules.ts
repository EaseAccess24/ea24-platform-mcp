import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerListSchedules(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "list_schedules",
    {
      description:
        "List recurring crawl schedules for the API key’s organisation.",
      inputSchema: z.object({
        rootUrl: z
          .string()
          .url()
          .optional()
          .describe("Optional filter by website root URL"),
      }),
    },
    async ({ rootUrl }) => {
      try {
        const data = await platform.listSchedules(rootUrl);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
