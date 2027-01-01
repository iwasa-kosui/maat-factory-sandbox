import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const directory = new URL("../docs/", import.meta.url);
const names = readdirSync(directory).filter((name) => name.endsWith(".md"));

test("docs に文書がある", () => {
  assert.ok(names.length > 0);
});

for (const name of names) {
  test(`${name} に見出しと本文がある`, () => {
    const [heading, ...body] = readFileSync(new URL(name, directory), "utf8").split("\n");
    assert.match(heading, /^# \S/);
    assert.ok(body.some((line) => line.trim() !== "" && !line.startsWith("#")));
  });
}
