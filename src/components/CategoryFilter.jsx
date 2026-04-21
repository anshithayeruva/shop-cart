import React, { useState, useEffect } from "react";
import "./CategoryFilter.css";

const CategoryFilter = ({ onCategoryChange, selectedCategory }) => {
  const [categories, setCategories] = useState([]);
  const apiBase = import.meta.env.VITE_API

  useEffect(() => {
    fetch(`${apiBase}/products/categories`)
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const getCategoryIcon = (category) => {
    const icons = {
      "electronics": "📱",
      "jewelery": "💎",
      "men's clothing": "👔",
      "women's clothing": "👗"
    };
    return icons[category] || "🛍";
  };

  const formatCategoryName = (category) => {
    return category.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  };

  return (
    <div className="category-filter-container">
      <div className="category-filter">
        <button
          className={`category-btn ${selectedCategory === "all" ? "active" : ""}`}
          onClick={() => onCategoryChange("all")}
        >
          <span className="category-icon">🛍</span>
          <span className="category-name">All</span>
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? "active" : ""}`}
            onClick={() => onCategoryChange(category)}
          >
            <span className="category-icon">{getCategoryIcon(category)}</span>
            <span className="category-name">{formatCategoryName(category)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
