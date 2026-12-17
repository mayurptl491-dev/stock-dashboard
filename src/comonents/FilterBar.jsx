
import React from "react";

function FilterBar({
  group,
  setGroup,
  store,
  setStore,
  confidence,
  setConfidence,
  clearFilters
}) {
  return (
    <section className="filter-bar">

      <div className="filter-group">
        <label htmlFor="group">Product group</label>
        <select
          id="group"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          <option value="All">All groups</option>
          <option value="Paithani">Paithani</option>
          <option value="Banarasi silk">Banarasi silk</option>
          <option value="Kanjeevaram">Kanjeevaram</option>
          <option value="Handloom cotton">Handloom cotton</option>
          <option value="Everyday sarees">Everyday sarees</option>
          <option value="Lehengas">Lehengas</option>
          <option value="Kurtas">Kurtas</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="store">Store</label>
        <select
          id="store"
          value={store}
          onChange={(e) => setStore(e.target.value)}
        >
          <option value="All">All stores</option>
          <option value="Store A">Store A</option>
          <option value="Store B">Store B</option>
          <option value="Store C">Store C</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="confidence">Confidence</label>
        <select
          id="confidence"
          value={confidence}
          onChange={(e) => setConfidence(e.target.value)}
        >
          <option value="All">All confidence</option>
          <option value="Move now">Move now</option>
          <option value="Small trial">Small trial</option>
          <option value="Watch">Watch</option>
        </select>
      </div>

      <button className="clear-button" onClick={clearFilters}>
        Clear filters
      </button>

    </section>
  );
}

export default FilterBar;
