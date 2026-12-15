import { HEROES } from "../data/heroes.js";
import { HERO_CLASSES } from "../data/heroClasses.js";

export default function HeroSelector({ value, onChange }) {
  return (
    <select
      aria-label="Hero name"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">Select by class</option>

      {Object.keys(HERO_CLASSES).map((heroClass) => (
        <optgroup
          key={heroClass}
          label={heroClass.charAt(0).toUpperCase() + heroClass.slice(1)}
        >
          {HEROES.filter(
            (hero) => hero.heroClass === heroClass
          ).map((hero) => (
            <option key={hero.name} value={hero.name}>
              {hero.name}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}