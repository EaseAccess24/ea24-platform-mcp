import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerBulkUpdateIssues(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "bulk_update_issues",
    {
      description:
        "Bulk create/update page issue fixes. Each item needs pageId, selector, ruleId, attributeName; attributeValue often from get_page_issues suggestions.",
      inputSchema: z.object({
        issues: z
          .array(
            z.object({
              pageId: z.string().uuid(),
              selector: z.string(),
              ruleId: z.string(),
              attributeName: z.string(),
              attributeValue: z.string().optional(),
            }),
          )
          .min(1),
      }),
    },
    async ({ issues }) => {
      try {
        const data = await platform.bulkUpdateIssues(issues);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
