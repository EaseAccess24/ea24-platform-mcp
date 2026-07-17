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
  source: string;
};

export type TriggerCrawlResponse = {
  message: string;
  taskId: string;
  websiteId: string;
  rootUrl: string;
  depthLimit: number;
  initialUrls: string[];
  saveOption: string;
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
  organisationId?: string;
  saveOption?: SaveOption;
  initialUrls?: string[];
};

export function createCrawlerClient(http: HttpClient) {
  return {
    listWebsites(page = 1, limit = 10) {
      return http.get<ListWebsitesResponse>("/api/crawls", { page, limit });
    },

    startCrawl(input: TriggerCrawlInput) {
      const saveOption = input.saveOption ?? "save";
      return http.post<TriggerCrawlResponse>(
        "/api/crawls/trigger",
        {
          rootUrl: input.rootUrl,
          depthLimit: input.depthLimit ?? 5,
          organisationId: input.organisationId ?? "",
          ...(input.initialUrls ? { initialUrls: input.initialUrls } : {}),
        },
        { saveOption },
      );
    },

    getWebsiteStatus(websiteId: string) {
      return http.get<WebsiteStatus>(
        `/api/crawls/${encodeURIComponent(websiteId)}`,
      );
    },
  };
}

export type CrawlerClient = ReturnType<typeof createCrawlerClient>;
