import React from "react";

export default function OrderQueue({ queue, onServe, onCancel }) {
  return (
    <div className="order-queue">
      <h3>Order Queue ({queue.length})</h3>
      <ul>
        {queue.map((order) => (
          <li key={order.id} className="order-item">
            <span>{order.menuItem.name} </span>
            <button onClick={() => onServe(order.id)}>Serve</button>
            <button
              onClick={() => onCancel(order.id)}
              className="cancel-button"
              style={{ marginLeft: "0.5em" }}
            >
              Cancel
            </button>
            <span>{new Date(order.createdAt).toLocaleTimeString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
