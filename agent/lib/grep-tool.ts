import { defineTool } from "eve/tools";
import { type GrepToolOutput, grep } from "eve/tools/grep";

/**
 * Grep wrapper that keeps the pre-1.0 default of returning matching lines.
 *
 * @remarks
 * eve 1.0 changed `grep` so an omitted `outputMode` lists matching files.
 * Stations and the orchestrator previously received matching lines, so this
 * wrapper fills `outputMode: "content"` when the caller leaves it unset.
 */
export default defineTool({
  ...grep,
  async execute(input, ctx) {
    const result = await grep.execute(
      { ...input, outputMode: input.outputMode ?? "content" },
      ctx
    );
    if (
      result !== null &&
      typeof result === "object" &&
      Symbol.asyncIterator in result
    ) {
      throw new Error("grep returned a stream; expected a search result.");
    }
    return result as GrepToolOutput;
  },
});
