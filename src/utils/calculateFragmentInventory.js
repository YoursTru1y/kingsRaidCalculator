import { FRAGMENTS } from "../data/fragments.js";

export function calculateFragmentInventory(
  ownedFragments,
  requiredFragments
) {
  if (
    !ownedFragments ||
    typeof ownedFragments !== "object" ||
    Array.isArray(ownedFragments)
  ) {
    throw new Error("Invalid fragment inventory.");
  }

  if (
    !requiredFragments ||
    typeof requiredFragments !== "object" ||
    Array.isArray(requiredFragments)
  ) {
    throw new Error("Invalid fragment requirements.");
  }

  const results = {};

  for (const fragment of FRAGMENTS) {
    const owned = ownedFragments[fragment] ?? 0;
    const required = requiredFragments[fragment] ?? 0;

    if (!Number.isSafeInteger(owned) || owned < 0) {
      throw new Error(`Invalid owned quantity for ${fragment}.`);
    }

    if (!Number.isSafeInteger(required) || required < 0) {
      throw new Error(`Invalid required quantity for ${fragment}.`);
    }

    results[fragment] = {
      owned,
      required,
      shortage: Math.max(required - owned, 0),
      surplus: Math.max(owned - required, 0),
      sufficient: owned >= required,
    };
  }

  return results;
}