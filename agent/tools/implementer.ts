import { defineWorkflowTool } from "eve/tools";
import { z } from "zod";
import { IMPLEMENTER_OUTPUT_SCHEMA } from "../lib/station-schemas.js";

export default defineWorkflowTool({
  description:
    "Execute an approved implementation plan in a checkout of the factory repository: " +
    "write the code on a feature branch, run the repository's own checks, commit, and " +
    "push the branch. Returns the branch name, per-file change summary, verification " +
    "results, and deviations. The caller passes the work item, classification, and full " +
    "analysis in the message, plus an artifact id when the analyst saved its full detail " +
    "as one; on a revision run it also passes the existing branch and the reviewer's " +
    "findings.",
  async execute({ message }, ctx) {
    "use workflow";
    const response = await ctx.agent("implementer").send(message, {
      outputSchema: IMPLEMENTER_OUTPUT_SCHEMA,
      signal: ctx.abortSignal,
    });
    const result = await response.result();
    if (result.status !== "completed" || result.data === undefined) {
      return {
        error:
          result.error?.message ??
          result.reply ??
          `Station implementer ended with status ${result.status}.`,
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
