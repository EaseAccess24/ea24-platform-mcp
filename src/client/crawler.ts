import type { HttpClient } from "./http.js";

export type SaveOption = "save" | "partial_save" | "no_save";

export type ListWebsitesResponse = {
  data: Array<{
    id: string;
    rootUrl: string;
    depthLimit: number | null;
    status: string;
    lastScanStartedAt: string | null;
    lastScanFinishedAt: string | null;
    initialScore: number | null;
    fixedScore: number | null;
    boostedScore: number | null;
    totalPages: number | null;
    totalIssues: number | null;
    pageCount: number;
  }>;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  source?: string;
};

export type TriggerCrawlResponse = {
  message: string;
  taskId: string;
  websiteId: string;
  rootUrl: string;
  depthLimit: number;
  initialUrls: string[];
  saveOption?: string;
};

export type WebsiteStatus = {
  id: string;
  rootUrl: string;
  depthLimit: number | null;
  status: string;
  lastScanStartedAt: string | null;
  lastScanFinishedAt: string | null;
  totalPages: number | null;
  totalIssues: number | null;
  initialScore: number | null;
  fixedScore: number | null;
  boostedScore: number | null;
};

export type TriggerCrawlInput = {
  rootUrl: string;
  depthLimit?: number;
  saveOption?: SaveOption;
  confirm?: boolean;
};

export type ListPagesResponse = {
  data?: unknown[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  [key: string]: unknown;
};

export type PageIssuesResponse = {
  issues: unknown[];
};

export type PageReportResponse = Record<string, unknown>;

export type ScanSinglePageResponse = Record<string, unknown>;

export type CreditsBalanceResponse = {
  balance: number;
  planBalance: number;
  addonBalance: number;
  reserved: number;
  available: number;
  consumed: number;
  periodStartBalance: number;
  planKey: string | null;
  planAllotment: number;
  overageBillingEnabled: boolean;
  subscriptionStatus: string | null;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
};

export type UpdatePageIssueInput = {
  pageId: string;
  ruleId: string;
  attributeName?: string;
  attributeValue?: string;
  selector?: string;
  actionType?:
    | "set_attribute"
    | "create_element"
    | "remove_attribute"
    | "remove_element";
  parentSelector?: string;
  elementTag?: string;
  elementContent?: string;
};

export type BulkIssueInput = {
  pageId: string;
  selector: string;
  ruleId: string;
  attributeName: string;
  attributeValue?: string;
};

export type GenerateAltTextInput = {
  imageIds?: string[];
  pageId?: string;
  language?: string;
  withAltText?: boolean;
  confirm?: boolean;
};

export type CreateScheduleInput = {
  rootUrl: string;
  depthLimit?: number;
  saveOption?: SaveOption;
  timezone?: string;
  scheduleHour?: number;
  scheduleMinute?: number;
  confirm?: boolean;
};

export type WebsiteEnvironment = "production" | "sandbox";

export type AddWebsiteInput = {
  domain: string;
  environment?: WebsiteEnvironment;
};

export type AddWebsiteResponse = {
  id: string;
  domain: string;
  environment: WebsiteEnvironment;
  /** The key to install the widget with: the embed key (production) or the sandbox key (sandbox). */
  key: string | null;
  note?: string;
};

export function createPlatformClient(http: HttpClient) {
  return {
    listWebsites(page = 1, limit = 10) {
      return http.get<ListWebsitesResponse>("/api/v1/websites", { page, limit });
    },

    addWebsite(input: AddWebsiteInput) {
      return http.post<AddWebsiteResponse>("/api/v1/websites", {
        domain: input.domain,
        environment: input.environment ?? "production",
      });
    },

    startCrawl(input: TriggerCrawlInput) {
      return http.post<TriggerCrawlResponse>("/api/v1/crawls", {
        rootUrl: input.rootUrl,
        depthLimit: input.depthLimit ?? 5,
        saveOption: input.saveOption ?? "save",
        confirm: input.confirm,
      });
    },

    getWebsiteStatus(websiteId: string) {
      return http.get<WebsiteStatus>(
        `/api/v1/websites/${encodeURIComponent(websiteId)}`,
      );
    },

    listPages(websiteId: string, page = 1, limit = 20) {
      return http.get<ListPagesResponse>(
        `/api/v1/websites/${encodeURIComponent(websiteId)}/pages`,
        { page, limit },
      );
    },

    getPageIssues(pageId: string) {
      return http.get<PageIssuesResponse>(
        `/api/v1/pages/${encodeURIComponent(pageId)}/issues`,
      );
    },

    getPageReport(pageId: string) {
      return http.get<PageReportResponse>(
        `/api/v1/pages/${encodeURIComponent(pageId)}/report`,
      );
    },

    scanSinglePage(url: string, confirm?: boolean) {
      return http.post<ScanSinglePageResponse>("/api/v1/scans/single", {
        url,
        confirm,
      });
    },

    getCredits() {
      return http.get<CreditsBalanceResponse>("/api/v1/credits");
    },

    updatePageIssue(input: UpdatePageIssueInput) {
      const { pageId, ...body } = input;
      return http.post<{ issue: unknown }>(
        `/api/v1/pages/${encodeURIComponent(pageId)}/issues`,
        body,
      );
    },

    bulkUpdateIssues(issues: BulkIssueInput[]) {
      return http.post<Record<string, unknown>>("/api/v1/issues/bulk", {
        issues,
      });
    },

    listAltTexts(input: {
      domain: string;
      page?: number;
      limit?: number;
      searchUrl?: string;
      filters?: string;
    }) {
      return http.get<Record<string, unknown>>("/api/v1/alt-text", {
        domain: input.domain,
        page: input.page ?? 1,
        limit: input.limit ?? 15,
        searchUrl: input.searchUrl,
        filters: input.filters,
      });
    },

    generateAltText(input: GenerateAltTextInput) {
      return http.post<{ runId: string }>("/api/v1/alt-text/generate", input);
    },

    getAltTextStatus(runId: string) {
      return http.get<{ status: string }>(
        `/api/v1/alt-text/jobs/${encodeURIComponent(runId)}`,
      );
    },

    updateAltText(imageId: string, altText: string) {
      return http.patch<{ image: { id: string; altText: string | null } }>(
        `/api/v1/alt-text/${encodeURIComponent(imageId)}`,
        { altText },
      );
    },

    listSchedules(rootUrl?: string) {
      return http.get<{ schedules: unknown[] }>("/api/v1/schedules", {
        rootUrl,
      });
    },

    createSchedule(input: CreateScheduleInput) {
      return http.post<Record<string, unknown>>("/api/v1/schedules", input);
    },

    deleteSchedule(scheduleId: string) {
      return http.delete<{ message: string }>(
        `/api/v1/schedules/${encodeURIComponent(scheduleId)}`,
      );
    },
  };
}

/** @deprecated Use createPlatformClient */
export const createCrawlerClient = createPlatformClient;

export type PlatformClient = ReturnType<typeof createPlatformClient>;
export type CrawlerClient = PlatformClient;
