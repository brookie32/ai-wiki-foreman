import { defineWorkflowTool } from "eve/tools";
import { z } from "zod";
import { REVIEWER_OUTPUT_SCHEMA } from "../lib/station-schemas.js";

export default defineWorkflowTool({
  description:
    "Independently review a pushed factory branch against the original work item and its " +
    "acceptance criteria: fetch the branch, read the real diff, re-run cheap checks, and " +
    "return approve, request_changes, or reject with specific findings. Never modifies " +
    "code. The caller passes the work item, the analysis with acceptance criteria, the " +
    "branch name, and the implementer's report in the message, plus an artifact id when " +
    "the analyst saved its full detail as one.",
  async execute({ message }, ctx) {
    "use workflow";
    const response = await ctx.agent("reviewer").send(message, {
      outputSchema: REVIEWER_OUTPUT_SCHEMA,
      signal: ctx.abortSignal,
    });
    const result = await response.result();
    if (result.status !== "completed" || result.data === undefined) {
      return {
        error:
          result.error?.message ??
          result.reply ??
          `Station reviewer ended with status ${result.status}.`,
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
