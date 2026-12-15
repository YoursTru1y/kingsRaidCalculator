import { test } from "node:test";
import assert from "node:assert/strict";

import { calculateFragmentInventory } from "../src/utils/calculateFragmentInventory.js";

test("Calculate fragment shortage", () => {
  const result = calculateFragmentInventory(
    { justice: 500 },
    { justice: 745 }
  );

  assert.deepEqual(result.justice, {
    owned: 500,
    required: 745,
    shortage: 245,
    surplus: 0,
    sufficient: false,
  });
});

test("Calculate fragment surplus", () => {
  const result = calculateFragmentInventory(
    { force: 400 },
    { force: 360 }
  );

  assert.deepEqual(result.force, {
    owned: 400,
    required: 360,
    shortage: 0,
    surplus: 40,
    sufficient: true,
  });
});

test("Handle exact fragment requirements", () => {
  const result = calculateFragmentInventory(
    { wisdom: 100 },
    { wisdom: 100 }
  );

  assert.deepEqual(result.wisdom, {
    owned: 100,
    required: 100,
    shortage: 0,
    surplus: 0,
    sufficient: true,
  });
});

test("Default missing inventory quantities to zero", () => {
  const result = calculateFragmentInventory(
    {},
    { patience: 385 }
  );

  assert.equal(result.patience.shortage, 385);
  assert.equal(result.patience.owned, 0);
  assert.equal(result.patience.sufficient, false);
});

test("Default missing requirements to zero", () => {
  const result = calculateFragmentInventory(
    { harmony: 200 },
    {}
  );

  assert.equal(result.harmony.surplus, 200);
  assert.equal(result.harmony.required, 0);
});

test("Return results for all seven fragment types", () => {
  const result = calculateFragmentInventory({}, {});

  assert.equal(Object.keys(result).length, 7);
});

test("Reject negative inventory quantities", () => {
  assert.throws(
    () => calculateFragmentInventory({ justice: -10 }, {}),
    /Invalid owned quantity/
  );
});

test("Reject decimal inventory quantities", () => {
  assert.throws(
    () => calculateFragmentInventory({ justice: 1.5 }, {}),
    /Invalid owned quantity/
  );
});

test("Reject string inventory quantities", () => {
  assert.throws(
    () => calculateFragmentInventory({ justice: "100" }, {}),
    /Invalid owned quantity/
  );
});

test("Reject negative fragment requirements", () => {
  assert.throws(
    () => calculateFragmentInventory({}, { justice: -100 }),
    /Invalid required quantity/
  );
});

test("Reject invalid inventory input", () => {
  assert.throws(
    () => calculateFragmentInventory(null, {}),
    /Invalid fragment inventory/
  );
});

test("Reject invalid requirements input", () => {
  assert.throws(
    () => calculateFragmentInventory({}, null),
    /Invalid fragment requirements/
  );
});