import {
  AWAKENING_COSTS,
  MIN_STAR,
  MAX_STAR,
} from "../data/awakeningCosts.js";

import { HERO_CLASSES } from "../data/heroClasses.js";

export function calculateAwakening(
  heroClass,
  currentStar,
  targetStar
) {
  if (!Object.hasOwn(HERO_CLASSES, heroClass)) {
    throw new Error("Invalid hero class.");
  }

  if (
    !Number.isInteger(currentStar) ||
    !Number.isInteger(targetStar) ||
    currentStar < MIN_STAR ||
    targetStar > MAX_STAR ||
    currentStar >= targetStar
  ) {
    throw new Error("Invalid awakening range.");
  }

  let totalCost = 0;

  for (let star = currentStar; star < targetStar; star++) {
    totalCost += AWAKENING_COSTS[star];
  }

  const requiredFragments = {};

  for (const fragment of HERO_CLASSES[heroClass]) {
    requiredFragments[fragment] = totalCost;
  }

  return requiredFragments;
}