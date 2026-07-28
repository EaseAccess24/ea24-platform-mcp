import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerGetAltTextStatus(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "get_alt_text_status",
    {
      description:
        "Poll status of an alt-text generation job started by generate_alt_text (runId).",
      inputSchema: z.object({
        runId: z.string().describe("runId from generate_alt_text"),
      }),
    },
    async ({ runId }) => {
      try {
        const data = await platform.getAltTextStatus(runId);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
