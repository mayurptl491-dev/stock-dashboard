
import React from "react";

function Header() {
  return (
    <header className="dashboard-header">
      <div>
        <p className="eyebrow">FORESIGHTFLOW / RETAIL INTELLIGENCE</p>
        <h1>Stock, price and supplier decisions</h1>
        <p className="header-subtitle">
          Make smarter stock decisions across your stores.
        </p>
      </div>

      <div className="sample-banner">
        <span>ⓘ</span>
        This dashboard uses sample data
      </div>
    </header>
  );
}

export default Header;
