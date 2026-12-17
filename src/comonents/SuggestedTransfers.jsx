
import React, { useMemo, useState } from "react";

function formatRupees(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function SuggestedTransfers({ transfers = [] }) {
  const [sortBy, setSortBy] = useState("costValueInr");
  const [sortDirection, setSortDirection] = useState("desc");

  function handleSort(column) {
    if (sortBy === column) {
      setSortDirection((current) =>
        current === "asc" ? "desc" : "asc"
      );
    } else {
      setSortBy(column);
      setSortDirection("desc");
    }
  }

  const sortedTransfers = useMemo(() => {
    return [...transfers].sort((a, b) => {
      const first = Number(a[sortBy]);
      const second = Number(b[sortBy]);

      return sortDirection === "asc"
        ? first - second
        : second - first;
    });
  }, [transfers, sortBy, sortDirection]);

  function sortIndicator(column) {
    if (sortBy !== column) return "";
    return sortDirection === "asc" ? " ↑" : " ↓";
  }

  return (
    <section className="transfers-card">
      <div className="transfers-heading">
        <div>
          <h2>Suggested transfers</h2>
          <p>
            Recommended stock movements between stores.
          </p>
        </div>

        <span className="transfer-count">
          {transfers.length} transfers
        </span>
      </div>

      {sortedTransfers.length === 0 ? (
        <p className="empty-transfers">
          No transfers match these filters.
        </p>
      ) : (
        <div className="transfers-table-wrapper">
          <table className="transfers-table">
            <thead>
              <tr>
                <th>Design</th>
                <th>Product group</th>
                <th>From</th>
                <th>To</th>

                <th>
                  <button
                    type="button"
                    className="sort-button"
                    onClick={() => handleSort("units")}
                  >
                    Units{sortIndicator("units")}
                  </button>
                </th>

                <th>
                  <button
                    type="button"
                    className="sort-button"
                    onClick={() => handleSort("costValueInr")}
                  >
                    Cost value{sortIndicator("costValueInr")}
                  </button>
                </th>

                <th>Confidence</th>
                <th>Why</th>
              </tr>
            </thead>

            <tbody>
              {sortedTransfers.map((item) => (
                <tr key={item.design}>
                  <td className="design-cell">{item.design}</td>
                  <td>{item.productGroup}</td>
                  <td>{item.from}</td>
                  <td>{item.to}</td>
                  <td>{item.units}</td>
                  <td className="cost-cell">
                    {formatRupees(item.costValueInr)}
                  </td>
                  <td>
                    <span
                      className={`confidence-badge ${item.confidence
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {item.confidence}
                    </span>
                  </td>
                  <td className="why-cell">{item.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default SuggestedTransfers;
