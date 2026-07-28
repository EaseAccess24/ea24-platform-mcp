import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerListAltTexts(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "list_alt_texts",
    {
      description:
        "List images/alt-text rows for a website domain. Use image ids with generate_alt_text or update_alt_text.",
      inputSchema: z.object({
        domain: z
          .string()
          .describe("Website root URL or domain (from list_websites rootUrl)"),
        page: z.number().int().min(1).optional(),
        limit: z.number().int().min(1).max(100).optional(),
        searchUrl: z
          .string()
          .optional()
          .describe("Filter by page URL substring"),
        filters: z
          .string()
          .optional()
          .describe(
            'Comma-separated: "needs-review" and/or "ai-suggested"',
          ),
      }),
    },
    async (args) => {
      try {
        const data = await platform.listAltTexts(args);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
