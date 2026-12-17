
import React from "react";

function DashboardTabs({ activeTab, setActiveTab }) {
  const tabs = ["Stock", "Price", "Suppliers", "Exports"];

  return (
    <div className="dashboard-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={activeTab === tab}
          className={activeTab === tab ? "tab active" : "tab"}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default DashboardTabs;
