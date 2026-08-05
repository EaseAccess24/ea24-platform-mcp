import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerListPages(server: McpServer, platform: PlatformClient) {
  server.registerTool(
    "list_pages",
    {
      description:
        "List crawled pages for a website. Returns page IDs, URLs, and scores. Use page IDs with get_page_issues and get_page_report.",
      inputSchema: z.object({
        websiteId: z.string().uuid().describe("Website UUID from list_websites"),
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
          .describe("Page size (default 20)"),
      }),
    },
    async ({ websiteId, page, limit }) => {
      try {
        const data = await platform.listPages(
          websiteId,
          page ?? 1,
          limit ?? 20,
        );
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
