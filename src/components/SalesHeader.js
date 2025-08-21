import React from "react";

export default function SalesHeader({ sales, queueCount }) {
  return (
    <div className="header">
      <div>
        <h2>Add@ Dashboard</h2>
        <div>{new Date().toLocaleTimeString()}</div>
      </div>
      <div className="header-stats">
        <div className="stat-item">
          <span>Orders in Queue</span>
          <h2 style={{ color: "#d69e2e" }}>{queueCount}</h2>
        </div>
        <div className="stat-item">
          <span>Today's Sales</span>
          <h2 style={{ color: "#38a169" }}>₹{sales}</h2>
        </div>
      </div>
    </div>
  );
}
