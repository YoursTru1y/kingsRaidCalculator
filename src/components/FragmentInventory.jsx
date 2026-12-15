import { FRAGMENTS } from "../data/fragments.js";

export default function FragmentInventory({ inventory, onChange }) {
  return (
    <section className="fragment-inventory">
      <h2>Your Fragment Inventory</h2>

      <div className="inventory-grid">
        {FRAGMENTS.map((fragment) => (
          <label key={fragment} className="fragment-input">
            <span>
              {fragment.charAt(0).toUpperCase() + fragment.slice(1)}
            </span>

            <input
              type="number"
              min="0"
              max={Number.MAX_SAFE_INTEGER}
              step="1"
              value={inventory[fragment] ?? 0}
              onChange={(event) => {
                const quantity = Number(event.target.value);

                if (Number.isSafeInteger(quantity) && quantity >= 0) {
                  onChange(fragment, quantity);
                }
              }}
            />
          </label>
        ))}
      </div>
    </section>
  );
}