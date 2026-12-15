import { HERO_CLASSES } from "../data/heroClasses.js";

export default function HeroClassSelector({ value, onChange }) {
  return (
    <select
      aria-label="Hero class"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {Object.keys(HERO_CLASSES).map((heroClass) => (
        <option key={heroClass} value={heroClass}>
          {heroClass.charAt(0).toUpperCase() + heroClass.slice(1)}
        </option>
      ))}
    </select>
  );
}