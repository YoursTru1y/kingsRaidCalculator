import { test } from "node:test";
import assert from "node:assert/strict";

import { calculateAwakening } from "../src/utils/calculateAwakening.js";

test("Knight: awakening from 1 to 5 stars", () => {
  assert.deepEqual(calculateAwakening("knight", 1, 5), {
    justice: 385,
    strategy: 385,
    patience: 385,
  });
});

test("Warrior: awakening from 3 to 5 stars", () => {
  assert.deepEqual(calculateAwakening("warrior", 3, 5), {
    justice: 360,
    force: 360,
    fortune: 360,
  });
});

test("Assassin: awakening from 2 to 4 stars", () => {
  assert.deepEqual(calculateAwakening("assassin", 2, 4), {
    wisdom: 100,
    patience: 100,
    fortune: 100,
  });
});

test("Archer: awakening from 4 to 5 stars", () => {
  assert.deepEqual(calculateAwakening("archer", 4, 5), {
    force: 280,
    strategy: 280,
    harmony: 280,
  });
});

test("Mechanic: awakening from 1 to 5 stars", () => {
  assert.deepEqual(calculateAwakening("mechanic", 1, 5), {
    wisdom: 385,
    strategy: 385,
    fortune: 385,
  });
});

test("Reject invalid awakening range", () => {
  assert.throws(
    () => calculateAwakening("knight", 5, 1),
    /Invalid awakening range/
  );
});

test("Reject invalid hero class", () => {
  assert.throws(
    () => calculateAwakening("invalidClass", 1, 5),
    /Invalid hero class/
  );
});

test("Reject awakening beyond maximum star level", () => {
  assert.throws(
    () => calculateAwakening("knight", 1, 6),
    /Invalid awakening range/
  );
});

test("Reject awakening to the same star level", () => {
  assert.throws(
    () => calculateAwakening("knight", 3, 3),
    /Invalid awakening range/
  );
});

test("Reject non-integer star levels", () => {
  assert.throws(
    () => calculateAwakening("knight", 1.5, 5),
    /Invalid awakening range/
  );
});

test("Wizard: awakening from 1 to 5 stars", () => {
  assert.deepEqual(calculateAwakening("wizard", 1, 5), {
    force: 385,
    wisdom: 385,
    harmony: 385,
  });
});

test("Priest: awakening from 1 to 5 stars", () => {
  assert.deepEqual(calculateAwakening("priest", 1, 5), {
    justice: 385,
    patience: 385,
    harmony: 385,
  });
});