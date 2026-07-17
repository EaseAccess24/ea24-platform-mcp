import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { CrawlerClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerStartCrawl(server: McpServer, crawler: CrawlerClient) {
  server.registerTool(
    "start_crawl",
    {
      description:
        "Start an accessibility crawl for a website URL. Returns taskId and websiteId. Use get_website_status with websiteId to poll progress.",
      inputSchema: z.object({
        rootUrl: z.string().url().describe("Root URL to crawl (https://…)"),
        depthLimit: z
          .number()
          .int()
          .min(1)
          .max(10)
          .optional()
          .describe("Max crawl depth (1–10, default 5)"),
        organisationId: z
          .string()
          .optional()
          .describe("Organisation ID (optional for local spike)"),
        saveOption: z
          .enum(["save", "partial_save", "no_save"])
          .optional()
          .describe("How to persist crawl results (default save)"),
      }),
    },
    async ({ rootUrl, depthLimit, organisationId, saveOption }) => {
      try {
        const data = await crawler.startCrawl({
          rootUrl,
          depthLimit,
          organisationId,
          saveOption,
        });
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
