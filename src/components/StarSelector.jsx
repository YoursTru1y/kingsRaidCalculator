import { MIN_STAR, MAX_STAR } from "../data/awakeningCosts.js";

export default function StarSelector({
  value,
  onChange,
  min = MIN_STAR,
  max = MAX_STAR,
  label = "Star level",
}) {
  const stars = Array.from(
    { length: Math.max(0, max - min + 1) },
    (_, index) => min + index
  );

  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
    >
      {stars.map((star) => (
        <option key={star} value={star}>
          {star} ★
        </option>
      ))}
    </select>
  );
}