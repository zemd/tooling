import assert from "node:assert/strict";
import { test } from "node:test";
import { Linter } from "eslint";

import { react } from "./index.ts";

function lintClock(configs: Linter.Config[]) {
  const messages = new Linter().verify(
    "export function Clock() { return <span>{Date.now()}</span> }",
    configs,
    "src/Clock.tsx",
  );

  assert.ok(!messages.some((message) => message.fatal));
  return messages.find((message) => message.ruleId === "react-hooks/purity");
}

void test("reports React Compiler diagnostics through the Hooks plugin by default", () => {
  const configs = react({ enableRefresh: false, parserOptions: { project: false } });
  assert.equal(lintClock(configs)?.severity, 2);
});

void test("builds React configs without optional compiler or refresh rules", () => {
  const configs = react({
    enableReact19: false,
    enableRefresh: false,
    files: ["src/**/*.tsx"],
    parserOptions: { project: false },
  });

  assert.deepEqual(
    configs.map((config) => config.name),
    ["zemd/react/setup", "zemd/react/rules"],
  );
  assert.equal(lintClock(configs), undefined);
  const rules = configs[1]?.rules;
  assert.equal(rules?.["react-hooks/rules-of-hooks"], "error");
  assert.equal(rules?.["react-hooks/exhaustive-deps"], "warn");
});
