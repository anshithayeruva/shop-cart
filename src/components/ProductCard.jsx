import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { wishlist, addToCart, addToWishlist, removeFromWishlist } = useContext(CartContext);
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="product-card">
      <span className="badge">🔥 TOP</span>
      <button
        className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
        onClick={() => (isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product))}
        aria-label={isWishlisted ? "Remove from wishlists" : "Add to wishlist"}
      >
        ♥
      </button>

      <img src={product.image} alt={product.title} className="product-image" />

      <h4 className="product-title">{product.title}</h4>

      <p className="product-price">${product.price}</p>

      <button className="cart-btn" onClick={() => addToCart(product)}>
        Carts
      </button>
    </div>
  );
};

export default ProductCard;