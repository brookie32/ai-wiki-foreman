import { defineWorkflowTool } from "eve/tools";
import { z } from "zod";
import { ANALYST_OUTPUT_SCHEMA } from "../lib/station-schemas.js";

export default defineWorkflowTool({
  description:
    "Analyze a classified work item against the real repository checkout and produce an " +
    "implementation plan: problem statement, approach, ordered steps, affected files, " +
    "risks, acceptance criteria, and test strategy. Planning only; writes no code. The " +
    "caller passes the work item, its classification, and any research findings in the " +
    "message, plus a research artifact id when the researcher saved a full memo. May " +
    "save its own deep supporting detail as an analysis artifact and return the id.",
  async execute({ message }, ctx) {
    "use workflow";
    const response = await ctx.agent("analyst").send(message, {
      outputSchema: ANALYST_OUTPUT_SCHEMA,
      signal: ctx.abortSignal,
    });
    const result = await response.result();
    if (result.status !== "completed" || result.data === undefined) {
      return {
        error:
          result.error?.message ??
          result.reply ??
          `Station analyst ended with status ${result.status}.`,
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
