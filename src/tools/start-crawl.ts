import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { confirmInput } from "../lib/confirm.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerStartCrawl(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "start_crawl",
    {
      description:
        "Start an accessibility crawl for a website URL. Organisation is taken from the API key. Returns taskId and websiteId. Use get_website_status with websiteId to poll progress. Uses credits (see confirm).",
      inputSchema: z.object({
        rootUrl: z.string().url().describe("Root URL to crawl (https://…)"),
        depthLimit: z
          .number()
          .int()
          .min(1)
          .max(10)
          .optional()
          .describe("Max crawl depth (1–10, default 5)"),
        saveOption: z
          .enum(["save", "partial_save", "no_save"])
          .optional()
          .describe("How to persist crawl results (default save)"),
        confirm: confirmInput,
      }),
    },
    async ({ rootUrl, depthLimit, saveOption, confirm }) => {
      try {
        const data = await platform.startCrawl({
          rootUrl,
          depthLimit,
          saveOption,
          confirm,
        });
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
