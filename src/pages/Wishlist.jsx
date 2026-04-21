import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Wishlist.css";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useContext(CartContext);

  return (
    <div className="wishlist-page">
      <div className="wishlist-hero">
        <div>
          <h2>Your Wish List</h2>
          <p>
            Save the products you love for later and move them to your cart when you're ready to purchase.
          </p>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <p>Your wish list is currently empty.</p>
          <p>Browse products on the Home page and save your favorites.</p>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div key={product.id} className="wishlist-card">
              <img src={product.image} alt={product.title} />
              <div className="wishlist-info">
                <h4>{product.title}</h4>
                <p className="price">${product.price}</p>
              </div>
              <div className="wishlist-actions">
                <button onClick={() => removeFromWishlist(product.id)} className="wishlist-remove">
                  Remove
                </button>
                <button onClick={() => addToCart(product)} className="wishlist-addcart">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
