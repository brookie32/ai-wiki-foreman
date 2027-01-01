import { defineAgent } from "eve";
import { MODELS } from "../../lib/models.js";

/**
 * Station 1: triage.
 *
 * @remarks
 * Runs on a fast, cheap model because classification is a shaping step, not
 * an analysis step. The station receives only text (the work item plus any
 * thread context the orchestrator packs into `message`) and returns the
 * structured classification the rest of the pipeline routes on.
 * `needs_clarification` is the pipeline's stop signal; the orchestrator asks
 * the human instead of proceeding on guesses. Hidden from the root model:
 * the root calls the `classifier` workflow tool, which requests this
 * station's structured output.
 */
export default defineAgent({
  description:
    "Classify an incoming work item: type (bug/feature/refactor/question/chore/security), " +
    "priority, complexity, affected area, and whether it is actionable or needs " +
    "clarification. Fast triage only; no analysis or implementation. The caller passes " +
    "the work item verbatim in the message.",
  model: MODELS.classifier,
  tool: false,
});
