import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerUpdatePageIssue(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "update_page_issue",
    {
      description:
        "Create or update a remediation fix for a page issue. Values often come from get_page_issues (attributeValue suggestions). Supports set_attribute, create_element, remove_attribute, remove_element.",
      inputSchema: z.object({
        pageId: z.string().uuid().describe("Page UUID from list_pages"),
        ruleId: z.string().describe("Axe rule id"),
        selector: z.string().optional().describe("CSS selector"),
        attributeName: z.string().optional(),
        attributeValue: z.string().optional(),
        actionType: z
          .enum([
            "set_attribute",
            "create_element",
            "remove_attribute",
            "remove_element",
          ])
          .optional()
          .describe("Default set_attribute"),
        parentSelector: z.string().optional(),
        elementTag: z.string().optional(),
        elementContent: z.string().optional(),
      }),
    },
    async (args) => {
      try {
        const data = await platform.updatePageIssue(args);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
