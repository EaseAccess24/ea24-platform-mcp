import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerUpdateAltText(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "update_alt_text",
    {
      description:
        "Apply or clear alt text for an image. Empty altText clears/reverts to the crawler initial value.",
      inputSchema: z.object({
        imageId: z.string().uuid().describe("Image id from list_alt_texts"),
        altText: z
          .string()
          .describe("New alt text; empty string to clear/revert"),
      }),
    },
    async ({ imageId, altText }) => {
      try {
        const data = await platform.updateAltText(imageId, altText);
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
