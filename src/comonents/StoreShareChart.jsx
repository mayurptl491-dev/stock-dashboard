
import React from "react";

function StoreShareChart({ storeShares = [] }) {
  if (!storeShares.length) {
    return <p>No store share data available.</p>;
  }

  return (
    <section className="share-card">
      <div className="share-heading">
        <div>
          <h2>Share of stock vs share of sales</h2>
          <p>Compare each store's stock with its sales contribution.</p>
        </div>
      </div>

      <div className="share-legend">
        <span>
          <span className="share-legend-box stock-color" />
          Stock share
        </span>

        <span>
          <span className="share-legend-box sales-color" />
          Sales share
        </span>
      </div>

      <div className="share-list">
        {storeShares.map((item) => (
          <div className="share-store" key={item.store}>
            <h3>{item.store}</h3>

            <div className="share-bars">
              <div className="share-bar-row">
                <span className="share-label">Stock</span>

                <div className="share-track">
                  <div
                    className="share-bar stock-color"
                    style={{ width: `${item.stockShare * 100}%` }}
                  />
                </div>

                <strong>
                  {(item.stockShare * 100).toFixed(0)}%
                </strong>
              </div>

              <div className="share-bar-row">
                <span className="share-label">Sales</span>

                <div className="share-track">
                  <div
                    className="share-bar sales-color"
                    style={{ width: `${item.salesShare * 100}%` }}
                  />
                </div>

                <strong>
                  {(item.salesShare * 100).toFixed(0)}%
                </strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StoreShareChart;
