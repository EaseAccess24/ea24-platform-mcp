import type { McpServer } from "@modelcontextprotocol/server";
import type { CrawlerClient } from "../client/crawler.js";
import { registerBulkUpdateIssues } from "./bulk-update-issues.js";
import { registerCreateSchedule } from "./create-schedule.js";
import { registerDeleteSchedule } from "./delete-schedule.js";
import { registerGenerateAltText } from "./generate-alt-text.js";
import { registerGetAltTextStatus } from "./get-alt-text-status.js";
import { registerGetCredits } from "./get-credits.js";
import { registerGetPageIssues } from "./get-page-issues.js";
import { registerGetPageReport } from "./get-page-report.js";
import { registerGetWebsiteStatus } from "./get-website-status.js";
import { registerListAltTexts } from "./list-alt-texts.js";
import { registerListPages } from "./list-pages.js";
import { registerListSchedules } from "./list-schedules.js";
import { registerListWebsites } from "./list-websites.js";
import { registerScanSinglePage } from "./scan-single-page.js";
import { registerStartCrawl } from "./start-crawl.js";
import { registerUpdateAltText } from "./update-alt-text.js";
import { registerUpdatePageIssue } from "./update-page-issue.js";

export function registerAllTools(server: McpServer, crawler: CrawlerClient) {
  registerListWebsites(server, crawler);
  registerStartCrawl(server, crawler);
  registerGetWebsiteStatus(server, crawler);
  registerListPages(server, crawler);
  registerGetPageIssues(server, crawler);
  registerGetPageReport(server, crawler);
  registerScanSinglePage(server, crawler);
  registerGetCredits(server, crawler);
  registerUpdatePageIssue(server, crawler);
  registerBulkUpdateIssues(server, crawler);
  registerListAltTexts(server, crawler);
  registerGenerateAltText(server, crawler);
  registerGetAltTextStatus(server, crawler);
  registerUpdateAltText(server, crawler);
  registerListSchedules(server, crawler);
  registerCreateSchedule(server, crawler);
  registerDeleteSchedule(server, crawler);
}
