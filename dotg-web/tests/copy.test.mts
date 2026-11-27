import assert from "node:assert/strict";
import { test } from "node:test";
import { formatCopy } from "../src/content/copy/format.ts";

test("copy templates support reordered, repeated and numeric values", () => {
  assert.equal(formatCopy("{count}개 · {name} / {name}", { name: "DotG", count: 0 }), "0개 · DotG / DotG");
});

test("replacement values are inserted literally in a single pass", () => {
  assert.equal(formatCopy("{name} {count}", { name: "{count} $& <b>게임</b>", count: 3 }), "{count} $& <b>게임</b> 3");
});

test("missing placeholders fail instead of leaking an unresolved token", () => {
  // @ts-expect-error Missing placeholders must also fail type checking.
  assert.throws(() => formatCopy("{name}", {}), /Missing copy placeholder: name/);
});
