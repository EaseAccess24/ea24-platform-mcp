import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerDeleteSchedule(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "delete_schedule",
    {
      description: "Delete a recurring crawl schedule by id from list_schedules.",
      inputSchema: z.object({
        scheduleId: z.string().uuid(),
      }),
    },
    async ({ scheduleId }) => {
      try {
        const data = await platform.deleteSchedule(scheduleId);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
