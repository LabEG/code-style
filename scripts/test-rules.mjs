import { ESLint } from "eslint";
import assert from "node:assert/strict";
import config from "@labeg/code-style";

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config });
const [result] = await eslint.lintText("if (ready) start()\n", { filePath: "example.js" });
const errors = result.messages.filter(({ severity }) => severity === 2).map(({ ruleId }) => ruleId);
assert.ok(errors.includes("curly"), "Unbraced if statements must be rejected");
assert.ok(errors.includes("@stylistic/semi"), "Missing semicolons must be rejected");
