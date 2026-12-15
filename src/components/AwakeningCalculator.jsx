import { useState } from "react";

import { FRAGMENTS } from "../data/fragments.js";
import { HEROES } from "../data/heroes.js";
import { MIN_STAR, MAX_STAR } from "../data/awakeningCosts.js";

import { calculateMultipleAwakenings } from "../utils/calculateMultipleAwakenings.js";
import { calculateFragmentInventory } from "../utils/calculateFragmentInventory.js";

import HeroSelector from "./HeroSelector.jsx";
import HeroClassSelector from "./HeroClassSelector.jsx";
import StarSelector from "./StarSelector.jsx";
import FragmentInventory from "./FragmentInventory.jsx";
import CalculationResults from "./CalculationResults.jsx";

function createHero() {
  return {
    id: crypto.randomUUID(),
    heroName: "",
    heroClass: "knight",
    currentStar: MIN_STAR,
    targetStar: MAX_STAR,
  };
}

export default function AwakeningCalculator() {
  const [inventory, setInventory] = useState(() =>
    Object.fromEntries(
      FRAGMENTS.map((fragment) => [fragment, 0])
    )
  );

  const [heroes, setHeroes] = useState(() => [createHero()]);

  function updateInventory(fragment, quantity) {
    setInventory((previousInventory) => ({
      ...previousInventory,
      [fragment]: quantity,
    }));
  }

  function addHero() {
    const newHero = createHero();

    setHeroes((previousHeroes) => [
      ...previousHeroes,
      newHero,
    ]);
  }

  function removeHero(id) {
    setHeroes((previousHeroes) =>
      previousHeroes.filter((hero) => hero.id !== id)
    );
  }

  function updateHero(id, field, value) {
    setHeroes((previousHeroes) =>
      previousHeroes.map((hero) => {
        if (hero.id !== id) {
          return hero;
        }

        const updatedHero = {
          ...hero,
          [field]: value,
        };

        if (updatedHero.targetStar <= updatedHero.currentStar) {
          updatedHero.targetStar = updatedHero.currentStar + 1;
        }

        return updatedHero;
      })
    );
  }

  function selectHero(id, heroName) {
  const selectedHero = HEROES.find(
    (hero) => hero.name === heroName
  );

  setHeroes((previousHeroes) =>
    previousHeroes.map((hero) =>
      hero.id === id
        ? {
            ...hero,
            heroName,
            heroClass: selectedHero
              ? selectedHero.heroClass
              : hero.heroClass,
          }
        : hero
    )
  );
}

  let results = null;
  let errorMessage = null;

  try {
    const requiredFragments = calculateMultipleAwakenings(heroes);

    results = calculateFragmentInventory(
      inventory,
      requiredFragments
    );
  } catch (error) {
    errorMessage = error.message;
  }

  return (
    <main className="awakening-calculator">
      <header className="calculator-header">
        <h1>King's Raid Re:Verse</h1>
        <p>Hero Awakening Calculator</p>
      </header>

      <FragmentInventory
        inventory={inventory}
        onChange={updateInventory}
      />

      <section className="awakening-planner">
        <h2>Awakening Planner</h2>

        <p>Heroes selected: {heroes.length}</p>

        <div className="hero-list">
          {heroes.map((hero, index) => (
            <div className="hero-row" key={hero.id}>
              <span>Hero {index + 1}</span>

              <HeroSelector
                value={hero.heroName}
                onChange={(value) => selectHero(hero.id, value)}
                />

                {hero.heroName ? (
                <span className="hero-class-label">
                    {hero.heroClass}
                </span>
                ) : (
                <HeroClassSelector
                    value={hero.heroClass}
                    onChange={(value) =>
                    updateHero(hero.id, "heroClass", value)
                    }
                />
                )}

              <StarSelector
                label="Current star level"
                value={hero.currentStar}
                min={MIN_STAR}
                max={MAX_STAR - 1}
                onChange={(value) =>
                  updateHero(hero.id, "currentStar", value)
                }
              />

              <StarSelector
                label="Target star level"
                value={hero.targetStar}
                min={hero.currentStar + 1}
                max={MAX_STAR}
                onChange={(value) =>
                  updateHero(hero.id, "targetStar", value)
                }
              />

              <button
                type="button"
                className="remove-button"
                onClick={() => removeHero(hero.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="add-button"
          onClick={addHero}
        >
          + Add Hero
        </button>
      </section>

      {errorMessage && (
        <p className="error-message" role="alert">
          {errorMessage}
        </p>
      )}

      {results && heroes.length > 0 && (
        <CalculationResults results={results} />
      )}

      {heroes.length === 0 && (
        <p>Add a hero to begin calculating.</p>
      )}
    </main>
  );
}