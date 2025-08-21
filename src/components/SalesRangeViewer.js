import React, { useState } from "react";
import { fetchSalesInRange } from "../api";

export default function SalesRangeViewer() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadSales = () => {
    if (!startDate || !endDate) {
      setError("Please select both start and end dates");
      return;
    }
    if (startDate > endDate) {
      setError("Start date cannot be after end date");
      return;
    }
    setError("");
    setLoading(true);
    fetchSalesInRange(startDate, endDate)
      .then((res) => {
        setSalesData(res.data);
      })
      .catch(() => {
        setError("Failed to fetch sales data");
        setSalesData([]);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div
      style={{
        maxWidth: 420,
        margin: "1rem auto",
        padding: "1rem",
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3>View Sales by Date Range</h3>
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <div>
          <label>Start Date:</label>
          <br />
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div>
          <label>End Date:</label>
          <br />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>
      <button
        onClick={loadSales}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: 8,
          border: "none",
          background: "#2370F4",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Load Sales
      </button>

      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
      {loading && <p>Loading...</p>}

      {!loading && salesData.length > 0 && (
        <>
          <table
            style={{
              width: "100%",
              marginTop: "1rem",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    borderBottom: "1px solid #ccc",
                    padding: "0.5rem 0",
                  }}
                >
                  Date
                </th>
                <th
                  style={{
                    borderBottom: "1px solid #ccc",
                    padding: "0.5rem 0",
                  }}
                >
                  Sales (₹)
                </th>
              </tr>
            </thead>
            <tbody>
              {salesData.map((sale) => (
                <tr key={sale.id}>
                  <td style={{ padding: "0.5rem 0" }}>{sale.date}</td>
                  <td style={{ padding: "0.5rem 0" }}>{sale.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {!loading && !error && salesData.length === 0 && (
        <p style={{ marginTop: "1rem" }}>No sales data for selected range.</p>
      )}
    </div>
  );
}
