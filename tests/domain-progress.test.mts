import assert from "node:assert/strict";
import { test } from "node:test";
import { getDomainProgress } from "../src/lib/domain-progress.ts";

test("distinguishes no answers from a score of zero and rounds the learner's score", () => {
  assert.deepEqual(getDomainProgress(0, 0), { hasAnswers: false, percent: 0 });
  assert.deepEqual(getDomainProgress(0, 3), { hasAnswers: true, percent: 0 });
  assert.deepEqual(getDomainProgress(2, 3), { hasAnswers: true, percent: 67 });
});
