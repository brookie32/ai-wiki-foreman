import { defineWorkflowTool } from "eve/tools";
import { z } from "zod";
import { CLASSIFIER_OUTPUT_SCHEMA } from "../lib/station-schemas.js";

export default defineWorkflowTool({
  description:
    "Classify an incoming work item: type (bug/feature/refactor/question/chore/security), " +
    "priority, complexity, affected area, and whether it is actionable or needs " +
    "clarification. Fast triage only; no analysis or implementation. The caller passes " +
    "the work item verbatim in the message.",
  async execute({ message }, ctx) {
    "use workflow";
    const response = await ctx.agent("classifier").send(message, {
      outputSchema: CLASSIFIER_OUTPUT_SCHEMA,
      signal: ctx.abortSignal,
    });
    const result = await response.result();
    if (result.status !== "completed" || result.data === undefined) {
      return {
        error:
          result.error?.message ??
          result.reply ??
          `Station classifier ended with status ${result.status}.`,
        success: false as const,
      };
    }
    return result.data;
  },
  inputSchema: z.object({
    message: z
      .string()
      .min(1)
      .describe(
        "Everything the station needs; it never sees the parent conversation."
      ),
  }),
});
