
import React, { useState } from "react";
import { Lock, Unlock } from "lucide-react";

function PriceCutPanel({ price = 799 }) {
  const [isPaid, setIsPaid] = useState(false);

  function handleUnlock() {
    const confirmUnlock = window.confirm(
      `Unlock Price-cut Suggestions for ₹${price}?`
    );

    if (confirmUnlock) {
      setIsPaid(true);
    }
  }

  return (
    <section className="price-cut-card">
      <div className="price-cut-header">
        <div>
          <h2>Price-cut suggestions</h2>
          <p>Discover products that may benefit from price reductions.</p>
        </div>

        {isPaid ? (
          <span className="unlocked-label">
            <Unlock size={15} /> Unlocked
          </span>
        ) : (
          <span className="locked-label">
            <Lock size={15} /> Locked
          </span>
        )}
      </div>

      {isPaid ? (
        <div className="unlocked-content">
          <h3>Price insights unlocked!</h3>
          <p>
            These are sample price-cut recommendations for demonstration.
          </p>

          <div className="price-insight">
            <strong>Product group: Everyday sarees</strong>
            <p>Suggested price reduction: 10%</p>
            <span>Example recommendation</span>
          </div>

          <div className="price-insight">
            <strong>Product group: Kurtas</strong>
            <p>Suggested price reduction: 5%</p>
            <span>Example recommendation</span>
          </div>
        </div>
      ) : (
        <div className="locked-content">
          <div className="blurred-placeholder">
            <div className="fake-chart">
              <div style={{ height: "55%" }} />
              <div style={{ height: "85%" }} />
              <div style={{ height: "40%" }} />
              <div style={{ height: "70%" }} />
              <div style={{ height: "30%" }} />
            </div>

            <div className="fake-lines">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="unlock-overlay">
            <Lock size={30} />
            <h3>Premium feature</h3>
            <p>Unlock price-cut suggestions to view recommendations.</p>

            <button onClick={handleUnlock}>
              Unlock for ₹{price.toLocaleString("en-IN")}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default PriceCutPanel;
