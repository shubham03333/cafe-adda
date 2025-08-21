import React, { useEffect, useState } from "react";
import {
  fetchMenu,
  fetchOrderQueue,
  addOrder,
  serveOrder,
  fetchTodaySales,
  cancelOrder,
  fetchSalesInRange,
} from "./api";
import SalesHeader from "./components/SalesHeader";
import MenuGrid from "./components/MenuGrid";
import OrderQueue from "./components/OrderQueue";
import ErrorPage from "./components/ErrorPage";
import SalesRangeViewer from "./components/SalesRangeViewer";
import "./App.css"; // Assuming you have some basic styles

function App() {
  const [menu, setMenu] = useState([]);
  const [queue, setQueue] = useState([]);
  const [sales, setSales] = useState(0);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSalesHistory, setShowSalesHistory] = useState(false);

  const handleApiError = (err, context = "operation") => {
    console.error(`Error during ${context}:`, err);
    setError({
      message: err.message || `Failed to ${context}`,
      stack: err.stack,
      isConnectionError: err.code === "ERR_NETWORK" || !navigator.onLine,
    });
    setLoading(false);
  };

  const clearError = () => {
    setError(null);
    setLoading(true);
  };

  const loadSales = async () => {
    try {
      const res = await fetchTodaySales();
      setSales(res.data);
    } catch (err) {
      handleApiError(err, "fetching sales data");
      throw err;
    }
  };

  const loadMenu = async () => {
    try {
      const res = await fetchMenu();
      setMenu(res.data);
    } catch (err) {
      handleApiError(err, "fetching menu");
      throw err;
    }
  };

  const loadQueue = async () => {
    try {
      const res = await fetchOrderQueue();
      setQueue(res.data);
    } catch (err) {
      handleApiError(err, "fetching order queue");
      throw err;
    }
  };

  const loadAll = async () => {
    try {
      clearError();
      await Promise.all([loadMenu(), loadQueue(), loadSales()]);
      setLoading(false);
    } catch (err) {
      // Error already handled in individual functions
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAddOrder = async (menuItemId) => {
    try {
      await addOrder(menuItemId);
      await loadAll();
    } catch (err) {
      handleApiError(err, "adding order");
    }
  };

  const handleServe = async (orderId) => {
    try {
      await serveOrder(orderId);
      await loadQueue();
      await loadSales();
    } catch (err) {
      handleApiError(err, "serving order");
    }
  };

  if (error) {
    return (
      <ErrorPage
        error={error}
        onRetry={loadAll}
        isConnectionError={error.isConnectionError}
      />
    );
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading cafe dashboard...</p>
        </div>
      </div>
    );
  }

  const handleCancel = (orderId) => {
    cancelOrder(orderId).then(() => {
      fetchOrderQueue().then((res) => setQueue(res.data));
    });
  };

  return (
    <div className="app">
      <SalesHeader sales={sales} queueCount={queue.length} />
      <MenuGrid menu={menu} onAddOrder={handleAddOrder} />
      <OrderQueue queue={queue} onServe={handleServe} onCancel={handleCancel} />

      {/* Sales History Button */}
      <div className="sales-history-button-container">
        <button
          className="sales-history-button"
          onClick={() => setShowSalesHistory(!showSalesHistory)}
        >
          {showSalesHistory ? "Hide Sales History" : "View Sales History"}
        </button>
      </div>

      {/* Conditionally render SalesRangeViewer */}
      {showSalesHistory && <SalesRangeViewer />}
    </div>
  );
}

export default App;
