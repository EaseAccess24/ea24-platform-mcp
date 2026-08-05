import { PlatformHttpError } from "../client/http.js";

export function jsonResult(data: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(data, null, 2),
      },
    ],
  };
}

export function errorResult(error: unknown) {
  if (error instanceof PlatformHttpError) {
    return {
      isError: true as const,
      content: [
        {
          type: "text" as const,
          text: `${error.message}\n\n${error.body}`,
        },
      ],
    };
  }

  const message = error instanceof Error ? error.message : String(error);
  return {
    isError: true as const,
    content: [{ type: "text" as const, text: message }],
  };
}
