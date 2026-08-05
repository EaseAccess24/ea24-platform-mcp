import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { CrawlerClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerGetWebsiteStatus(
  server: McpServer,
  crawler: CrawlerClient,
) {
  server.registerTool(
    "get_website_status",
    {
      description:
        "Get crawl status, scores, and page/issue totals for a website by UUID (from list_websites or start_crawl).",
      inputSchema: z.object({
        websiteId: z
          .string()
          .uuid()
          .describe("Website UUID returned by start_crawl or list_websites"),
      }),
    },
    async ({ websiteId }) => {
      try {
        const data = await crawler.getWebsiteStatus(websiteId);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
