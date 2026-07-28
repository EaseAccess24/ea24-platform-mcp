import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerScanSinglePage(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "scan_single_page",
    {
      description:
        "Run a one-off accessibility scan for a single URL (does not require an existing website crawl). May take a while; returns the scan result when complete.",
      inputSchema: z.object({
        url: z.string().url().describe("Page URL to scan (https://…)"),
      }),
    },
    async ({ url }) => {
      try {
        const data = await platform.scanSinglePage(url);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
