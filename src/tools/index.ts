import type { McpServer } from "@modelcontextprotocol/server";
import type { CrawlerClient } from "../client/crawler.js";
import { registerGetWebsiteStatus } from "./get-website-status.js";
import { registerListWebsites } from "./list-websites.js";
import { registerStartCrawl } from "./start-crawl.js";

export function registerAllTools(server: McpServer, crawler: CrawlerClient) {
  registerListWebsites(server, crawler);
  registerStartCrawl(server, crawler);
  registerGetWebsiteStatus(server, crawler);
}
