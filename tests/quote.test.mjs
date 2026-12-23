import test from "node:test";
import assert from "node:assert/strict";
import { quoteFlatpackRepack } from "../quote.js";

test("valid TC-02 repack quote recommends MOQ 200", () => {
  const q = quoteFlatpackRepack({ current_height_cm: 25, target_height_cm: 16.7, length_cm: 45, width_cm: 35, freight_saved_cny: 17.73 });
  assert.equal(q.feasible, true);
  assert.equal(q.quotes[1].moq, 200);
  assert.equal(q.quotes[1].net_gain_per_unit_cny, 16.23);
  assert.equal(q.quotes[1].recommended, true);
});

test("invalid, negative, NaN, and Infinity inputs return infeasible and never recommend", () => {
  for (const args of [
    { current_height_cm: 25, target_height_cm: -3 },
    { current_height_cm: NaN, target_height_cm: 16 },
    { current_height_cm: 25, target_height_cm: 16, freight_saved_cny: -10 },
    { current_height_cm: 25, target_height_cm: 16, freight_saved_cny: Infinity },
    { current_height_cm: 15, target_height_cm: 20, freight_saved_cny: 17.73 },
    { current_height_cm: 25, target_height_cm: 16, freight_saved_cny: 0.4 },
    { current_height_cm: 25, target_height_cm: 16, length_cm: 120 },
  ]) {
    const q = quoteFlatpackRepack(args);
    assert.ok(q.quotes.every((t) => t.recommended === false), JSON.stringify(args));
  }
});
