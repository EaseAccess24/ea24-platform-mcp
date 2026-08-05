import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { CrawlerClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerListWebsites(
  server: McpServer,
  crawler: CrawlerClient,
) {
  server.registerTool(
    "list_websites",
    {
      description:
        "List crawled websites with status, accessibility scores, and issue/page counts. Paginated.",
      inputSchema: z.object({
        page: z
          .number()
          .int()
          .min(1)
          .optional()
          .describe("Page number (default 1)"),
        limit: z
          .number()
          .int()
          .min(1)
          .max(100)
          .optional()
          .describe("Page size (default 10)"),
      }),
    },
    async ({ page, limit }) => {
      try {
        const data = await crawler.listWebsites(page ?? 1, limit ?? 10);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
