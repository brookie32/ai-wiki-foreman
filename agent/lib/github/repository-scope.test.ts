import assert from "node:assert/strict";
import test from "node:test";
import { isFactoryRepository } from "./repository-scope.ts";

test("the shared connector dispatches only the configured factory repository", () => {
  assert.equal(
    isFactoryRepository(
      { name: "ai-wiki", owner: "brookie32" },
      "brookie32/ai-wiki"
    ),
    true
  );
  assert.equal(
    isFactoryRepository(
      { name: "AI-Wiki", owner: "Brookie32" },
      "brookie32/ai-wiki"
    ),
    true
  );
  assert.equal(
    isFactoryRepository(
      { name: "another-repo", owner: "brookie32" },
      "brookie32/ai-wiki"
    ),
    false
  );
});
