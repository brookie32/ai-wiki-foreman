import { defineWorkflowTool } from "eve/tools";
import { z } from "zod";
import { RESEARCHER_OUTPUT_SCHEMA } from "../lib/station-schemas.js";

export default defineWorkflowTool({
  description:
    "Research a topic on the open web for facts, statistics, primary sources, and links the " +
    "caller doesn't already have. Runs refined searches against reliable sources and returns " +
    "cited findings with confidence levels, plus the gaps it couldn't verify. May save a " +
    "long research memo as an artifact and return its id for later stations. The caller " +
    "passes the question and any known context in the message.",
  async execute({ message }, ctx) {
    "use workflow";
    const response = await ctx.agent("researcher").send(message, {
      outputSchema: RESEARCHER_OUTPUT_SCHEMA,
      signal: ctx.abortSignal,
    });
    const result = await response.result();
    if (result.status !== "completed" || result.data === undefined) {
      return {
        error:
          result.error?.message ??
          result.reply ??
          `Station researcher ended with status ${result.status}.`,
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
