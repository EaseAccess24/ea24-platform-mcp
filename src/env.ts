import "dotenv/config";

export type Env = {
  crawlerApiUrl: string;
  accessToken: string;
};

export function loadEnv(): Env {
  const crawlerApiUrl = (
    process.env.EA24_CRAWLER_API_URL ?? "http://localhost:5001"
  ).replace(/\/$/, "");

  const accessToken = process.env.EA24_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    throw new Error(
      "EA24_ACCESS_TOKEN is required. Copy a Clerk Bearer JWT into .env (see .env.example).",
    );
  }

  return { crawlerApiUrl, accessToken };
}
