import { DefaultSandbox, defineSandbox } from "eve/sandbox";
import {
  FACTORY_SANDBOX_CREATE_OPTIONS,
  factoryBootstrap,
  factoryOnSession,
  factoryRevalidationKey,
} from "../../lib/github/repo-sandbox.js";

/**
 * Implementer sandbox: a ready-to-work checkout of the factory repository.
 *
 * @remarks
 * Declared subagents share nothing with the root, so each station that needs
 * the repository authors its own sandbox from the shared builders in
 * `agent/lib/github/repo-sandbox.ts`. The clone and setup run once per
 * template build; each session pays only a fetch to the current default
 * branch, then branches, implements, verifies, and pushes from here.
 */
export const environment = DefaultSandbox.environment({
  prepare: factoryBootstrap,
  vercel: {
    ...FACTORY_SANDBOX_CREATE_OPTIONS,
    env: { FACTORY_REVALIDATION_KEY: factoryRevalidationKey() },
  },
});

export default defineSandbox(async () => {
  const sandbox = await environment.open();
  await factoryOnSession(sandbox);
  return sandbox;
});
