import * as z from "zod/v4";

/**
 * `confirm` for tools that spend credits. The platform refuses a call estimated above the
 * organisation's "ask before spending more than" threshold with 409 `needs-confirmation`
 * and the estimated credits, until the same call is repeated with `confirm: true`.
 */
export const confirmInput = z
  .boolean()
  .optional()
  .describe(
    "Leave out on the first call. If the answer is needs-confirmation, tell the user the estimated credits, and only after they agree repeat the same call with confirm: true.",
  );
