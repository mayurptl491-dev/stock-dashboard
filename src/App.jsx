
import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import Header from "./comonents/Header";
import FilterBar from "./comonents/FilterBar";
import DashboardTabs from "./comonents/DashboardTabs";
import KpiCards from "./comonents/KpiCard";
import WeeksCoverChart from "./comonents/WeeksCoverChart";
import StoreShareChart from "./comonents/StoreShareChart";
import SuggestedTransfers from "./comonents/SuggestedTransfers";
import PriceCutPanel from "./comonents/PriceCutPanel";

import "./comonents/styles/Dashboard.css";

function App() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read filters from URL
  const group = searchParams.get("group") || "All";
  const store = searchParams.get("store") || "All";
  const confidence = searchParams.get("confidence") || "All";

  const [activeTab, setActiveTab] = useState("Stock");
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard JSON data
  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const response = await fetch("/stock_dashboard.json");

        if (!response.ok) {
          throw new Error("Unable to load dashboard data.");
        }

        const data = await response.json();
        setDashboardData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  // Update filters in URL
  function updateFilter(key, value) {
    const params = new URLSearchParams(searchParams);

    if (value === "All") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    setSearchParams(params);
  }

  // Clear all filters
  function clearFilters() {
    setSearchParams({});
  }

  // Filter transfers
  const filteredTransfers = useMemo(() => {
    if (!dashboardData) return [];

    return dashboardData.transfers.filter((item) => {
      const matchesGroup =
        group === "All" || item.productGroup === group;

      const matchesStore =
        store === "All" ||
        item.from === store ||
        item.to === store;

      const matchesConfidence =
        confidence === "All" ||
        item.confidence === confidence;

      return (
        matchesGroup &&
        matchesStore &&
        matchesConfidence
      );
    });
  }, [dashboardData, group, store, confidence]);

  // Calculate summary values
  const totalUnits = filteredTransfers.reduce(
    (sum, item) => sum + item.units,
    0
  );

  const totalDesigns = new Set(
    filteredTransfers.map((item) => item.design)
  ).size;

  const readyToMove = filteredTransfers.filter(
    (item) => item.confidence === "Move now"
  ).length;

  return (
    <main className="dashboard-container">
      {/* Header */}
      <Header />

      {/* Filters */}
      <FilterBar
        group={group}
        setGroup={(value) => updateFilter("group", value)}
        store={store}
        setStore={(value) => updateFilter("store", value)}
        confidence={confidence}
        setConfidence={(value) =>
          updateFilter("confidence", value)
        }
        clearFilters={clearFilters}
      />

      {/* Dashboard tabs */}
      <DashboardTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Loading */}
      {loading && (
        <div className="status-message">
          Loading dashboard data...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="error-message">
          <h3>Something went wrong!</h3>
          <p>{error}</p>

          <button onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      )}

      {/* Dashboard content */}
      {!loading && !error && dashboardData && (
        <>
          {activeTab === "Stock" && (
            <>
              {/* KPI Cards */}
              <KpiCards kpis={dashboardData.kpis} />

              {/* Stock transfer summary */}
              <section className="summary-card">
                <h3>Stock transfer summary</h3>

                {filteredTransfers.length > 0 ? (
                  <p>
                    The rules suggest moving{" "}
                    <strong>{totalUnits} units</strong> across{" "}
                    <strong>{totalDesigns} designs</strong>, of which{" "}
                    <strong>
                      {readyToMove} are ready to move now.
                    </strong>
                  </p>
                ) : (
                  <p>No transfers match these filters.</p>
                )}
              </section>

              {/* Weeks of Cover Chart */}
              <WeeksCoverChart
                productGroups={dashboardData.productGroups.filter(
                  (item) =>
                    group === "All" || item.name === group
                )}
                selectedStore={store}
              />
              <StoreShareChart
                   storeShares={dashboardData.storeShares}
                  />

                  <SuggestedTransfers transfers={filteredTransfers} />

                  <PriceCutPanel
                     price={dashboardData.lockedPanel.priceInr}
                    />
            </>
          )}

          {/* Other tabs */}
          {activeTab !== "Stock" && (
            <div className="coming-soon">
              <h2>{activeTab} dashboard</h2>
              <p>Coming soon</p>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default App;
