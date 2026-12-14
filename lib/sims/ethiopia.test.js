import assert from "node:assert/strict";
import { test } from "node:test";
import { PLACES, HERITAGE, states, cities, placeById, heritageByPlace, scrambleWord } from "./ethiopia.js";

test("ethiopia has 12 regions and 2 chartered cities", () => {
  assert.equal(states().length, 12);
  assert.equal(cities().length, 2);
  assert.equal(PLACES.length, 14);
  assert.equal(cities().map(c => c.id).sort().join(","), "addis,diredawa");
});

test("heritage lists the 12 UNESCO sites", () => {
  assert.equal(HERITAGE.length, 12);
  assert.equal(HERITAGE.filter(site => site.kind === "cultural").length, 10);
  assert.equal(HERITAGE.filter(site => site.kind === "natural").length, 2);
  assert.equal(
    HERITAGE.map(site => site.id).sort().join(","),
    "aksum,awash,bale,gedeo,gondar,harar,konso,lalibela,melka,omo,simien,tiya",
  );
  for (const site of HERITAGE) {
    assert.ok(placeById(site.placeId), site.id);
    assert.equal(site.image, `./heritage/${site.id}.jpg`);
    assert.ok(site.quiz.options[site.quiz.answer], site.id);
  }
});

test("tigray opens onto the Aksum heritage", () => {
  const sites = heritageByPlace("tigray");
  assert.deepEqual(sites.map(site => site.id), ["aksum"]);
  assert.equal(placeById("tigray").name.en, "Tigray");
});

test("scrambleWord keeps every letter", () => {
  assert.equal(scrambleWord("LALIBELA").length, 8);
});
