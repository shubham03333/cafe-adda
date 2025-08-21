import React from "react";

export default function MenuGrid({ menu, onAddOrder }) {
  return (
    <div className="menu-grid">
      <h3>Menu Items</h3>
      <div className="grid">
        {menu.map((item) => (
          <button key={item.id} onClick={() => onAddOrder(item.id)}>
            <div>{item.name}</div>
            <div>₹{item.price}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
