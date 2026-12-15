import { test } from "node:test";
import assert from "node:assert/strict";

import { HEROES } from "../src/data/heroes.js";
import { HERO_CLASSES } from "../src/data/heroClasses.js";
import { calculateAwakening } from "../src/utils/calculateAwakening.js";

test("Hero roster contains 52 heroes", () => {
  assert.equal(HEROES.length, 52);
});

test("All heroes have valid classes", () => {
  for (const hero of HEROES) {
    assert.ok(
      Object.hasOwn(HERO_CLASSES, hero.heroClass),
      `Invalid class for ${hero.name}`
    );
  }
});

test("Hero names are unique", () => {
  const names = HEROES.map((hero) => hero.name);

  assert.equal(new Set(names).size, HEROES.length);
});

test("All seven hero classes are represented", () => {
  const classes = new Set(
    HEROES.map((hero) => hero.heroClass)
  );

  assert.equal(classes.size, 7);
});

test("Calculate awakening requirements for every hero", () => {
  for (const hero of HEROES) {
    const result = calculateAwakening(
      hero.heroClass,
      1,
      5
    );

    assert.equal(Object.keys(result).length, 3);

    for (const quantity of Object.values(result)) {
      assert.equal(quantity, 385);
    }
  }
});