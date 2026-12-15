import { test } from "node:test";
import assert from "node:assert/strict";

import { calculateMultipleAwakenings } from "../src/utils/calculateMultipleAwakenings.js";
import { calculateFragmentInventory } from "../src/utils/calculateFragmentInventory.js";

test("Calculate fragment inventory for multiple heroes", () => {
  const heroes = [
    {
      heroClass: "knight",
      currentStar: 1,
      targetStar: 5,
    },
    {
      heroClass: "warrior",
      currentStar: 3,
      targetStar: 5,
    },
    {
      heroClass: "assassin",
      currentStar: 2,
      targetStar: 4,
    },
  ];

  const ownedFragments = {
    justice: 500,
    force: 400,
    wisdom: 100,
    strategy: 200,
    patience: 600,
    harmony: 200,
    fortune: 300,
  };

  const requiredFragments = calculateMultipleAwakenings(heroes);

  const results = calculateFragmentInventory(
    ownedFragments,
    requiredFragments
  );

  assert.equal(results.justice.shortage, 245);
  assert.equal(results.force.surplus, 40);
  assert.equal(results.wisdom.shortage, 0);
  assert.equal(results.strategy.shortage, 185);
  assert.equal(results.patience.surplus, 115);
  assert.equal(results.harmony.surplus, 200);
  assert.equal(results.fortune.shortage, 160);

  const totalShortage = Object.values(results).reduce(
    (total, fragment) => total + fragment.shortage,
    0
  );

  const totalSurplus = Object.values(results).reduce(
    (total, fragment) => total + fragment.surplus,
    0
  );

  assert.equal(totalShortage, 590);
  assert.equal(totalSurplus, 355);
});

test("Player has sufficient fragments to awaken a hero", () => {
  const heroes = [
    {
      heroClass: "knight",
      currentStar: 1,
      targetStar: 5,
    },
  ];

  const ownedFragments = {
    justice: 385,
    strategy: 385,
    patience: 385,
  };

  const requiredFragments = calculateMultipleAwakenings(heroes);

  const results = calculateFragmentInventory(
    ownedFragments,
    requiredFragments
  );

  const canAwakenAll = Object.values(results).every(
    (fragment) => fragment.sufficient
  );

  assert.equal(canAwakenAll, true);
});

test("Player has insufficient fragments to awaken a hero", () => {
  const heroes = [
    {
      heroClass: "knight",
      currentStar: 1,
      targetStar: 5,
    },
  ];

  const ownedFragments = {
    justice: 384,
    strategy: 385,
    patience: 385,
  };

  const requiredFragments = calculateMultipleAwakenings(heroes);

  const results = calculateFragmentInventory(
    ownedFragments,
    requiredFragments
  );

  const canAwakenAll = Object.values(results).every(
    (fragment) => fragment.sufficient
  );

  assert.equal(canAwakenAll, false);
  assert.equal(results.justice.shortage, 1);
});