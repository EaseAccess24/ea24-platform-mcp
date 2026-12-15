import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { confirmInput } from "../lib/confirm.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerCreateSchedule(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "create_schedule",
    {
      description:
        "Create or update a daily recurring crawl schedule for a root URL (organisation from API key). Each run uses credits (see confirm).",
      inputSchema: z.object({
        rootUrl: z.string().url(),
        depthLimit: z.number().int().min(1).max(10).optional(),
        saveOption: z.enum(["save", "partial_save", "no_save"]).optional(),
        timezone: z.string().optional().describe("IANA timezone, default UTC"),
        scheduleHour: z
          .number()
          .int()
          .min(0)
          .max(23)
          .optional()
          .describe("Hour of day (0–23), default 0"),
        scheduleMinute: z
          .number()
          .int()
          .min(0)
          .max(59)
          .optional()
          .describe("Minute (0–59), default 0"),
        confirm: confirmInput,
      }),
    },
    async (args) => {
      try {
        const data = await platform.createSchedule(args);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
