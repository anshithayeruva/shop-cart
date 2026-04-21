import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiBase = import.meta.env.VITE_API 

  useEffect(() => {
    fetch(`${apiBase}/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load product");
        setLoading(false);
      });
  }, [id]);

 
  return (
   <>
    <div
      style={{
        padding: "30px",
        maxWidth: "900px",
        margin: "auto",
        display: "flex",
        gap: "30px",
        alignItems: "center",
      }}
    >
      {/* Image */}
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "250px", objectFit: "contain" }}
      />

      {/* Details */}
      <div>
        <h2>{product.title}</h2>
        <p style={{ color: "gray" }}>{product.category}</p>

        <p style={{ margin: "15px 0" }}>{product.description}</p>

        <h3>${product.price}</h3>

        {/* Buttons */}
        <div style={{ marginTop: "20px" }}>
          <button
            onClick={() => addToCart(product)}
            style={{
              padding: "10px 20px",
              background: "#ff9900",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
              fontWeight: "bold",
              marginRight: "10px",
            }}
          >
            Add to Cart
          </button>

          <Link to="/">
            <button
              style={{
                padding: "10px 20px",
                background: "#ddd",
                border: "none",
                cursor: "pointer",
                borderRadius: "5px",
              }}
            >
              Back
            </button>
          </Link>
        </div>
      </div>
    </div>
   </>
  );
};

export default ProductDetails;