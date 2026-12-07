import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import type { PlatformClient } from "../client/crawler.js";
import { errorResult, jsonResult } from "../lib/mcp-result.js";

export function registerAddWebsite(
  server: McpServer,
  platform: PlatformClient,
) {
  server.registerTool(
    "add_website",
    {
      description:
        "Add a website (domain) to the organisation, as Integrate's Add new domain does. Organisation is taken from the API key. " +
        "environment \"production\" (default) is the live website: it counts toward the plan and can be scanned. " +
        "environment \"sandbox\" is a dev, staging or local site for testing the widget before going live (localhost or 127.0.0.1 with a port, a .local or .test host, or a subdomain such as staging.example.com): free, not counted toward the plan, never scanned, up to 5 per organisation. " +
        "Returns the key to install the widget with: the embed key for production, the sandbox key (sbx_…) for sandbox. Needs the websites:write scope.",
      inputSchema: z.object({
        domain: z
          .string()
          .min(1)
          .describe("Domain to add, e.g. example.com, staging.example.com or localhost:3000"),
        environment: z
          .enum(["production", "sandbox"])
          .optional()
          .describe("production (default) for the live site; sandbox for dev, staging or localhost"),
      }),
    },
    async ({ domain, environment }) => {
      try {
        const data = await platform.addWebsite({ domain, environment });
        return jsonResult(data);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
