import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ id, title, price, discountPrice, image }) => {
  const navigate = useNavigate();
  const hasDiscount = discountPrice && discountPrice < price;
  
  const fallbackImage = "https://picsum.photos/300/300";

  return (
    <div 
      className="product-card"
      onClick={() => navigate(`/product/${id}`)}
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "8px",
        padding: "10px",
        margin: "10px",
        cursor: "pointer",
        width: "200px",
        textAlign: "center"
      }}
    >
      <div style={{ height: "150px", overflow: "hidden", marginBottom: "10px" }}>
        <img 
          src={image || fallbackImage} 
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={(e) => {
            e.target.src = fallbackImage;
            e.target.onerror = null;
          }}
        />
      </div>
      <h4 style={{ fontSize: "14px", marginBottom: "8px" }}>{title}</h4>
      <div>
        {hasDiscount ? (
          <>
            <span style={{ textDecoration: "line-through", color: "#888", marginRight: "8px" }}>
              ${price}
            </span>
            <span style={{ color: "#e53935", fontWeight: "bold" }}>
              ${discountPrice}
            </span>
          </>
        ) : (
          <span style={{ fontWeight: "bold" }}>${price}</span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;