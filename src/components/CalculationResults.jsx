import { FRAGMENTS } from "../data/fragments.js";

export default function CalculationResults({ results }) {
  const totals = Object.values(results).reduce(
    (total, fragment) => ({
      owned: total.owned + fragment.owned,
      required: total.required + fragment.required,
      shortage: total.shortage + fragment.shortage,
      surplus: total.surplus + fragment.surplus,
    }),
    {
      owned: 0,
      required: 0,
      shortage: 0,
      surplus: 0,
    }
  );

  const canAwakenAll = Object.values(results).every(
    (fragment) => fragment.sufficient
  );

  return (
    <section className="calculation-results">
      <h2>Calculation Results</h2>

      <p className={canAwakenAll ? "status-success" : "status-warning"}>
        {canAwakenAll
          ? "You have sufficient fragments for this plan."
          : "You need more fragments to complete this plan."}
      </p>

      <div className="table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>Fragment</th>
              <th>Owned</th>
              <th>Required</th>
              <th>Shortage</th>
              <th>Surplus</th>
            </tr>
          </thead>

          <tbody>
            {FRAGMENTS.map((fragment) => {
              const result = results[fragment];

              return (
                <tr key={fragment}>
                  <td className="fragment-name">{fragment}</td>
                  <td>{result.owned.toLocaleString()}</td>
                  <td>{result.required.toLocaleString()}</td>

                  <td className={result.shortage > 0 ? "shortage" : ""}>
                    {result.shortage.toLocaleString()}
                  </td>

                  <td className={result.surplus > 0 ? "surplus" : ""}>
                    {result.surplus.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr>
              <th>Total</th>
              <td>{totals.owned.toLocaleString()}</td>
              <td>{totals.required.toLocaleString()}</td>
              <td>{totals.shortage.toLocaleString()}</td>
              <td>{totals.surplus.toLocaleString()}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}