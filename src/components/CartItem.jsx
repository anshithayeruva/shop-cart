import React from "react";

const CartItem = ({ item, removeFromCart }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "15px",
        borderBottom: "1px solid #ccc",
        paddingBottom: "10px",
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        style={{ width: "80px", marginRight: "20px" }}
      />

      <div style={{ flex: 1 }}>
        <h4>{item.title}</h4>
        <p>${item.price}</p>
        <p>Qty: {item.quantity}</p>
      </div>
     
      <button
        onClick={() => removeFromCart(item.id)}
        style={{
          background: "red",
          color: "white",
          border: "none",
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;