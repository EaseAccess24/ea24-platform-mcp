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
};

export function createPlatformClient(http: HttpClient) {
  return {
    listWebsites(page = 1, limit = 10) {
      return http.get<ListWebsitesResponse>("/api/v1/websites", { page, limit });
    },

    startCrawl(input: TriggerCrawlInput) {
      return http.post<TriggerCrawlResponse>("/api/v1/crawls", {
        rootUrl: input.rootUrl,
        depthLimit: input.depthLimit ?? 5,
        saveOption: input.saveOption ?? "save",
      });
    },

    getWebsiteStatus(websiteId: string) {
      return http.get<WebsiteStatus>(
        `/api/v1/websites/${encodeURIComponent(websiteId)}`,
      );
    },
  };
}

/** @deprecated Use createPlatformClient */
export const createCrawlerClient = createPlatformClient;

export type PlatformClient = ReturnType<typeof createPlatformClient>;
export type CrawlerClient = PlatformClient;
