import type { Env } from "../env.js";

export class PlatformHttpError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body: string,
  ) {
    super(message);
    this.name = "PlatformHttpError";
  }
}

/** @deprecated Use PlatformHttpError */
export const CrawlerHttpError = PlatformHttpError;

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  query?: Record<string, string | number | undefined>;
  body?: unknown;
};

export function createHttpClient(env: Env) {
  async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const url = new URL(path, env.platformApiUrl);
    if (options.query) {
      for (const [key, value] of Object.entries(options.query)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const response = await fetch(url, {
      method: options.method ?? "GET",
      headers: {
        Authorization: `Bearer ${env.apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    const text = await response.text();
    if (!response.ok) {
      throw new PlatformHttpError(
        `Platform ${options.method ?? "GET"} ${url.pathname} failed (${response.status})`,
        response.status,
        text,
      );
    }

    if (!text) {
      return undefined as T;
    }

    try {
      return JSON.parse(text) as T;
    } catch {
      throw new PlatformHttpError(
        `Platform returned non-JSON for ${url.pathname}`,
        response.status,
        text,
      );
    }
  }

  return {
    get: <T>(path: string, query?: RequestOptions["query"]) =>
      request<T>(path, { method: "GET", query }),
    post: <T>(path: string, body: unknown, query?: RequestOptions["query"]) =>
      request<T>(path, { method: "POST", body, query }),
    patch: <T>(path: string, body: unknown, query?: RequestOptions["query"]) =>
      request<T>(path, { method: "PATCH", body, query }),
    delete: <T>(path: string, query?: RequestOptions["query"]) =>
      request<T>(path, { method: "DELETE", query }),
  };
}

export type HttpClient = ReturnType<typeof createHttpClient>;
