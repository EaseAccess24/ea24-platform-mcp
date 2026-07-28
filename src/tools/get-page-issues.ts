import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerGetPageIssues(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "get_page_issues",
    {
      description:
        "Get accessibility issues and fix payloads for a crawled page by pageId.",
      inputSchema: z.object({
        pageId: z.string().uuid().describe("Page UUID from list_pages"),
      }),
    },
    async ({ pageId }) => {
      try {
        const data = await platform.getPageIssues(pageId);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
