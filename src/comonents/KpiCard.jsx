
import React from "react";

function formatValue(value, format) {
  if (format === "percent") {
    return `${(value * 100).toFixed(1)}%`;
  }

  if (format === "inr") {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(2)} Cr`;
    }

    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)} L`;
    }

    return `₹${value.toLocaleString("en-IN")}`;
  }

  return value;
}

function KpiCards({ kpis }) {
  return (
    <section className="kpi-grid">
      {kpis.map((kpi, index) => (
        <div className="kpi-card" key={index}>
          <p className="kpi-label">{kpi.label}</p>

          <h2 className="kpi-value">
            {formatValue(kpi.value, kpi.format)}
          </h2>

          {kpi.change !== undefined && (
            <p className={kpi.change < 0 ? "negative" : "positive"}>
              {kpi.change < 0 ? "−" : "+"}
              {Math.abs(kpi.change)}
              {kpi.changeUnit === "points"
                ? " points"
                : "%"}
              <span> vs previous period</span>
            </p>
          )}

          {kpi.note && (
            <p className="kpi-note">{kpi.note}</p>
          )}
        </div>
      ))}
    </section>
  );
}

export default KpiCards;
