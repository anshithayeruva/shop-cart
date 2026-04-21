import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, setCart } = useContext(CartContext);

  // total price
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  // clear cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h2 style={{ marginBottom: "20px" }}>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h3>Your cart is empty 😢</h3>
          <Link to="/">
            <button
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                background: "#ff9900",
                border: "none",
                cursor: "pointer",
                borderRadius: "5px",
                fontWeight: "bold",
              }}
            >
              Go Shopping
            </button>
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              removeFromCart={removeFromCart}
            />
          ))}

          {/* Summary Section */}
          <div
            style={{
              marginTop: "30px",
              paddingTop: "20px",
              borderTop: "2px solid #ddd",
              textAlign: "right",
            }}
          >
            <p><strong>Items:</strong> {cart.length}</p>
            <h2>Total: ${total.toFixed(2)}</h2>

            <div style={{ marginTop: "15px" }}>
              <button
                onClick={clearCart}
                style={{
                  marginRight: "10px",
                  padding: "10px 15px",
                  background: "red",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "5px",
                }}
              >
                Clear Cart
              </button>

              <button
                style={{
                  padding: "10px 20px",
                  background: "#ff9900",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "5px",
                  fontWeight: "bold",
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;