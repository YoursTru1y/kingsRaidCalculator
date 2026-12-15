import { FRAGMENTS } from "../data/fragments.js";
import { calculateAwakening } from "./calculateAwakening.js";

export function calculateMultipleAwakenings(heroes) {
  if (!Array.isArray(heroes)) {
    throw new Error("Heroes must be an array.");
  }

  const totalFragments = Object.fromEntries(
    FRAGMENTS.map((fragment) => [fragment, 0])
  );

  for (const hero of heroes) {
    if (!hero || typeof hero !== "object") {
      throw new Error("Invalid hero entry.");
    }

    const { heroClass, currentStar, targetStar } = hero;

    const requiredFragments = calculateAwakening(
      heroClass,
      currentStar,
      targetStar
    );

    for (const [fragment, quantity] of Object.entries(requiredFragments)) {
      totalFragments[fragment] += quantity;
    }
  }

  return totalFragments;
}