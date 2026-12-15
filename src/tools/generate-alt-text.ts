import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { confirmInput } from "../lib/confirm.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerGenerateAltText(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "generate_alt_text",
    {
      description:
        "Start AI alt-text generation for imageIds or a whole pageId. Returns runId; poll with get_alt_text_status. Uses credits (see confirm).",
      inputSchema: z
        .object({
          imageIds: z.array(z.string().uuid()).min(1).optional(),
          pageId: z.string().uuid().optional(),
          language: z.string().optional().describe("Default en"),
          withAltText: z
            .boolean()
            .optional()
            .describe(
              "When using pageId: also regenerate images that already have alt text",
            ),
          confirm: confirmInput,
        })
        .refine((b) => Boolean(b.imageIds?.length) || Boolean(b.pageId), {
          message: "Provide imageIds or pageId",
        }),
    },
    async (args) => {
      try {
        const data = await platform.generateAltText(args);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
