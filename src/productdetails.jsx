import React from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  return (
    <div className="details">
      <h1>Product Details Page</h1>

      <h2>Product ID : {id}</h2>

      <Link to="/">
        <button>Back To Home</button>
      </Link>
    </div>
  );
}

export default ProductDetails;