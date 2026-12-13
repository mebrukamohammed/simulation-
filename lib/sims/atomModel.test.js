import assert from "node:assert/strict";
import { test } from "node:test";
import {
  challengeDeck,
  createAtomState,
  addParticle,
  readout,
  matchesTarget,
  resetAtom,
} from "./atomModel.js";

test("empty atom has no element", () => {
  const s = createAtomState();
  const r = readout(s, "en");
  assert.equal(r.empty, true);
  assert.equal(r.symbol, "?");
  assert.equal(r.mass, 0);
  assert.equal(r.charge, 0);
});

test("helium 2p 2n 2e reads He, mass 4, neutral, stable", () => {
  const s = createAtomState();
  for (let i = 0; i < 2; i++) {
    addParticle(s, "proton");
    addParticle(s, "neutron");
    addParticle(s, "electron");
  }
  const r = readout(s, "en");
  assert.equal(r.symbol, "He");
  assert.equal(r.name, "Helium");
  assert.equal(r.charge, 0);
  assert.equal(r.mass, 4);
  assert.equal(r.stable, true);
  assert.equal(matchesTarget(s, { kind: "atomicNumber", atomicNumber: 2 }), true);
  assert.equal(matchesTarget(s, { kind: "atomicMass", atomicMass: 4 }), true);
  assert.equal(matchesTarget(s, { kind: "charge", charge: 0 }), true);
});

test("atomic number only cares about protons", () => {
  const s = createAtomState();
  addParticle(s, "proton");
  addParticle(s, "proton");
  addParticle(s, "proton");
  addParticle(s, "neutron");
  addParticle(s, "electron");
  assert.equal(matchesTarget(s, { kind: "atomicNumber", atomicNumber: 3 }), true);
  assert.equal(matchesTarget(s, { kind: "atomicNumber", atomicNumber: 2 }), false);
});

test("atomic mass is protons plus neutrons, and needs a nucleus", () => {
  const bare = createAtomState();
  for (let i = 0; i < 12; i++) addParticle(bare, "neutron");
  assert.equal(matchesTarget(bare, { kind: "atomicMass", atomicMass: 12 }), false);

  const s = createAtomState();
  for (let i = 0; i < 8; i++) addParticle(s, "proton");
  for (let i = 0; i < 4; i++) addParticle(s, "neutron");
  assert.equal(matchesTarget(s, { kind: "atomicMass", atomicMass: 12 }), true);
  assert.equal(readout(s).mass, 12);
});

test("F- is fluorine with one extra electron", () => {
  const s = createAtomState();
  for (let i = 0; i < 9; i++) addParticle(s, "proton");
  for (let i = 0; i < 10; i++) addParticle(s, "electron");
  const r = readout(s, "en");
  assert.equal(r.symbol, "F");
  assert.equal(r.ion, "F−");
  assert.equal(r.charge, -1);
  assert.equal(matchesTarget(s, { kind: "ion", atomicNumber: 9, charge: -1 }), true);
  assert.equal(matchesTarget(s, { kind: "ion", atomicNumber: 9, charge: -2 }), false);
  assert.equal(matchesTarget(s, { kind: "ion", atomicNumber: 8, charge: -1 }), false);
});

test("charge is protons minus electrons", () => {
  const plus = createAtomState();
  addParticle(plus, "proton");
  addParticle(plus, "proton");
  addParticle(plus, "proton");
  addParticle(plus, "electron");
  addParticle(plus, "electron");
  assert.equal(matchesTarget(plus, { kind: "charge", charge: 1 }), true);
  assert.equal(matchesTarget(plus, { kind: "charge", charge: 0 }), false);

  const minus = createAtomState();
  for (let i = 0; i < 8; i++) addParticle(minus, "proton");
  for (let i = 0; i < 9; i++) addParticle(minus, "electron");
  assert.equal(matchesTarget(minus, { kind: "charge", charge: -1 }), true);

  const empty = createAtomState();
  assert.equal(matchesTarget(empty, { kind: "charge", charge: 0 }), false);
});

test("challenge deck mixes atomic number, mass, and charge", () => {
  const deck = challengeDeck(undefined, () => 0.42);
  assert.equal(deck.length, 9);
  const ids = new Set(deck.map(c => c.id));
  assert.equal(ids.size, 9);
  for (const kind of ["atomicNumber", "atomicMass", "ion"]) {
    assert.equal(deck.filter(c => c.kind === kind).length, 3);
  }
  const again = challengeDeck(deck[0].id, () => 0.42);
  assert.notEqual(again[0].id, deck[0].id);
});

test("reset clears particles", () => {
  const s = createAtomState();
  addParticle(s, "proton");
  resetAtom(s);
  assert.equal(s.protons, 0);
});
