import { test } from "node:test";
import assert from "node:assert/strict";

import { calculateMultipleAwakenings } from "../src/utils/calculateMultipleAwakenings.js";

test("Calculate awakening costs for multiple heroes", () => {
  const heroes = [
    {
      heroClass: "knight",
      currentStar: 1,
      targetStar: 5
    },
    {
      heroClass: "warrior",
      currentStar: 3,
      targetStar: 5
    },
    {
      heroClass: "assassin",
      currentStar: 2,
      targetStar: 4
    }
  ];

  assert.deepEqual(calculateMultipleAwakenings(heroes), {
    justice: 745,
    force: 360,
    wisdom: 100,
    strategy: 385,
    patience: 485,
    harmony: 0,
    fortune: 460
  });
});

test("Calculate awakening costs for duplicate hero classes", () => {
  const heroes = [
    {
      heroClass: "knight",
      currentStar: 1,
      targetStar: 5
    },
    {
      heroClass: "knight",
      currentStar: 1,
      targetStar: 5
    }
  ];

  assert.deepEqual(calculateMultipleAwakenings(heroes), {
    justice: 770,
    force: 0,
    wisdom: 0,
    strategy: 770,
    patience: 770,
    harmony: 0,
    fortune: 0
  });
});

test("Return zero fragments when no heroes are selected", () => {
  assert.deepEqual(calculateMultipleAwakenings([]), {
    justice: 0,
    force: 0,
    wisdom: 0,
    strategy: 0,
    patience: 0,
    harmony: 0,
    fortune: 0
  });
});

test("Reject invalid heroes input", () => {
  assert.throws(
    () => calculateMultipleAwakenings(null),
    /Heroes must be an array/
  );
});

test("Reject invalid hero entry", () => {
  assert.throws(
    () => calculateMultipleAwakenings([null]),
    /Invalid hero entry/
  );
});

test("Reject invalid hero class within multiple heroes", () => {
  assert.throws(
    () =>
      calculateMultipleAwakenings([
        {
          heroClass: "invalidClass",
          currentStar: 1,
          targetStar: 5
        }
      ]),
    /Invalid hero class/
  );
});

test("Reject invalid awakening range within multiple heroes", () => {
  assert.throws(
    () =>
      calculateMultipleAwakenings([
        {
          heroClass: "knight",
          currentStar: 5,
          targetStar: 1
        }
      ]),
    /Invalid awakening range/
  );
});