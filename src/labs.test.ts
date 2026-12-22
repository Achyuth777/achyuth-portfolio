import { test } from "node:test";
import assert from "node:assert/strict";
import {
  runway,
  health,
  approvals,
  canSettle,
  checkQuote,
  claims,
} from "./labs.ts";
test("stock shortfall and delay boundary", () => {
  assert.deepEqual(runway(600, 50, 12), { days: 12, shortfall: 0 });
  assert.equal(runway(600, 50, 15).shortfall, 150);
});
test("stress reduces health; repayment improves health", () => {
  assert.equal(health(10000, 5000, 0), 1.6);
  assert.equal(health(10000, 5000, 25), 1.2);
  assert.ok(health(10000, 5000, 25, 500) > 1.2);
  assert.equal(health(10000, 5000, 0, 5000), Infinity);
});
test("approval threshold and daily cap", () => {
  assert.equal(approvals(5000), 1);
  assert.equal(approvals(5001), 2);
  assert.equal(canSettle(6000, 1), false);
  assert.equal(canSettle(6000, 2), true);
  assert.equal(canSettle(26000, 2), false);
  assert.equal(canSettle(0, 2), false);
});
test("a quote is kept only when the answer contains those words", () => {
  const answer = "It’s fixed: I routed the calls through our own address.";
  assert.equal(checkQuote(answer, "Its fixed, I ROUTED the calls"), "kept");
  assert.equal(checkQuote(answer, "I led a team"), "never said");
  assert.equal(checkQuote(answer, "outed the calls"), "never said");
  assert.equal(checkQuote(answer, "own address"), "too short");
  assert.equal(checkQuote("", "own address again"), "never said");
});
test("a full item refuses the extra claims", () => {
  assert.deepEqual(claims(8, 1, true), { accepted: 1, refused: 7, extra: 0 });
  assert.deepEqual(claims(2, 4, true), { accepted: 2, refused: 0, extra: 0 });
  assert.deepEqual(claims(8, 1, false), { accepted: 8, refused: 0, extra: 7 });
  assert.deepEqual(claims(2, 4, false), { accepted: 2, refused: 0, extra: 0 });
});
