import assert from "node:assert/strict";
import { test } from "node:test";
import { addWire, challengeSolved, circuitStatus, CHALLENGES, DEMO_FRAMES } from "./circuit.js";

test("a closed loop lights the bulb", () => {
  const wires = addWire(addWire([], "plus", "bulbA"), "bulbB", "minus");
  const s = circuitStatus(wires, true);
  assert.equal(s.lit1, true);
  assert.equal(s.bypass, false);
});

test("one wire does not light the bulb", () => {
  const s = circuitStatus(addWire([], "plus", "bulbA"), true);
  assert.equal(s.lit1, false);
  assert.equal(s.flowing, false);
});

test("an open switch stops the flow", () => {
  const wires = ["plus|switchA", "bulbA|switchB", "bulbB|minus"];
  assert.equal(circuitStatus(wires, false).lit1, false);
  assert.equal(circuitStatus(wires, true).lit1, true);
});

test("a skip wire keeps the bulb dark", () => {
  const wires = ["minus|plus", "bulbA|plus", "bulbB|minus"];
  const s = circuitStatus(wires, true);
  assert.equal(s.bypass, true);
  assert.equal(s.lit1, false);
});

test("two bulbs in series both light", () => {
  const wires = ["bulbA|plus", "bulb2A|bulbB", "bulb2B|minus"];
  const s = circuitStatus(wires, true);
  assert.equal(s.lit1, true);
  assert.equal(s.lit2, true);
});

test("challenge list has many goals and the first one can be solved", () => {
  assert.ok(CHALLENGES.length >= 8);
  const done = addWire(addWire([], "plus", "bulbA"), "minus", "bulbB");
  assert.equal(challengeSolved(CHALLENGES[0], done, true), true);
  assert.equal(challengeSolved(CHALLENGES[0], [], true), false);
});

test("the demo ends with a lit bulb", () => {
  assert.equal(circuitStatus(DEMO_FRAMES.at(-1).wires, true).lit1, true);
});
