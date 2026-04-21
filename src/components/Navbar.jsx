import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const { cart, wishlist } = useContext(CartContext);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  const totalWishlist = wishlist.length;

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🛍 ShopEasy</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/wishlist" className="wishlist-link">
          Wishlist
          <span className="cart-badge">{totalWishlist}</span>
        </Link>

        <Link to="/cart" className="cart-link">
          🛒 Cart
          <span className="cart-badge">{totalItems}</span>
        </Link>
      </div>

      <button className="theme-toggle" onClick={toggleTheme} type="button">
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </nav>
  );
};

export default Navbar;