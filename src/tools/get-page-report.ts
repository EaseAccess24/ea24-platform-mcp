import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerGetPageReport(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "get_page_report",
    {
      description:
        "Get the detail accessibility report for a crawled page (axe summary). Large HTML is omitted by default.",
      inputSchema: z.object({
        pageId: z.string().uuid().describe("Page UUID from list_pages"),
      }),
    },
    async ({ pageId }) => {
      try {
        const data = await platform.getPageReport(pageId);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
