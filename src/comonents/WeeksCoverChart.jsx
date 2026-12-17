
import React, { useState } from "react";

const storeColors = {
  "Store A": "#2563eb",
  "Store B": "#16a34a",
  "Store C": "#f59e0b",
};

const storePositions = {
  "Store A": 8,
  "Store B": 24,
  "Store C": 40,
};

function getStatus(weeks, shortLimit, longLimit) {
  if (weeks < shortLimit) return "Short";
  if (weeks >= longLimit) return "Long";
  return "Healthy";
}

function WeeksCoverChart({ productGroups = [], selectedStore = "All" }) {
  const [selectedPoint, setSelectedPoint] = useState(null);

  if (!productGroups.length) {
    return <p>No product groups available.</p>;
  }

  const allValues = productGroups.flatMap((group) => [
    group.shortLimit,
    group.longLimit,
    ...Object.values(group.weeksOfCover),
  ]);

  const maxWeeks = Math.ceil(Math.max(...allValues) / 5) * 5 + 5;
  const ticks = [];

  for (let value = 0; value <= maxWeeks; value += 5) {
    ticks.push(value);
  }

  return (
    <section className="cover-card">
      <div className="cover-heading">
        <div>
          <h2>Weeks of cover</h2>
          <p>Stock availability across product groups</p>
        </div>
        <span className="cover-unit">Weeks</span>
      </div>

      <div className="cover-legend">
        {Object.entries(storeColors).map(([store, color]) => (
          <span className="legend-item" key={store}>
            <span
              className="legend-dot"
              style={{ backgroundColor: color }}
            />
            {store}
          </span>
        ))}
        <span className="legend-item">
          <span className="legend-band" />
          Healthy range
        </span>
      </div>

      <div className="cover-chart">
        {productGroups.map((group) => (
          <div className="cover-row" key={group.name}>
            <div className="cover-name">{group.name}</div>

            <div className="cover-plot">
              <div
                className="healthy-band"
                style={{
                  left: `${(group.shortLimit / maxWeeks) * 100}%`,
                  width: `${
                    ((group.longLimit - group.shortLimit) / maxWeeks) * 100
                  }%`,
                }}
              />

              {Object.entries(group.weeksOfCover).map(([store, weeks]) => {
                const status = getStatus(
                  weeks,
                  group.shortLimit,
                  group.longLimit
                );

                const isHighlighted =
                  selectedStore === "All" || selectedStore === store;

                const point = {
                  group: group.name,
                  store,
                  weeks,
                  status,
                };

                return (
                  <button
                    type="button"
                    key={store}
                    className="cover-dot"
                    aria-label={`${group.name}, ${store}: ${weeks} weeks, ${status}`}
                    title={`${store}: ${weeks} weeks — ${status}`}
                    onClick={() => setSelectedPoint(point)}
                    style={{
                      left: `calc(${(weeks / maxWeeks) * 100}% - 6px)`,
                      top: `${storePositions[store]}px`,
                      backgroundColor: storeColors[store],
                      opacity: isHighlighted ? 1 : 0.2,
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}

        <div className="cover-axis-row">
          <div className="cover-name" />
          <div className="cover-axis">
            {ticks.map((tick) => (
              <span key={tick} style={{ left: `${(tick / maxWeeks) * 100}%` }}>
                {tick}
              </span>
            ))}
          </div>
        </div>
      </div>

      {selectedPoint && (
        <div className="cover-detail">
          <div>
            <strong>{selectedPoint.group}</strong>
            <p>
              {selectedPoint.store}: {selectedPoint.weeks} weeks of cover
            </p>
          </div>
          <span className={`status-${selectedPoint.status.toLowerCase()}`}>
            {selectedPoint.status}
          </span>
          <button
            type="button"
            onClick={() => setSelectedPoint(null)}
            aria-label="Close chart detail"
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}

export default WeeksCoverChart;
