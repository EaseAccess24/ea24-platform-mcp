import "dotenv/config";

export type Env = {
  platformApiUrl: string;
  apiKey: string;
};

export function loadEnv(): Env {
  const platformApiUrl = (
    process.env.EA24_PLATFORM_API_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  const apiKey = process.env.EA24_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "EA24_API_KEY is required. Create an org API key in the platform dashboard (Organisation → API keys) and paste ea24_sk_… here.",
    );
  }

  return { platformApiUrl, apiKey };
}
