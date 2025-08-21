import axios from "axios";

const API_BASE = "http://localhost:8080/api";

export const fetchMenu = () => axios.get(`${API_BASE}/menu`);
export const fetchOrderQueue = () => axios.get(`${API_BASE}/orders/queue`);
export const addOrder = (menuItemId) =>
  axios.post(`${API_BASE}/orders/add/${menuItemId}`);
export const serveOrder = (orderId) =>
  axios.patch(`${API_BASE}/orders/${orderId}/serve`);
export const fetchTodaySales = () =>
  axios.get(`${API_BASE}/orders/sales/today`);
export const cancelOrder = (orderId) =>
  axios.delete(`${API_BASE}/orders/${orderId}`);
export const fetchSalesInRange = (startDate, endDate) =>
  axios.get(`${API_BASE}/daily-sales/range?start=${startDate}&end=${endDate}`);
