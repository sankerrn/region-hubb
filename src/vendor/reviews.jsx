import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const VendorreviewProducts = () => {
  const { vendorId } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchVendorProducts = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/vendor-products/${vendorId}`);
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching vendor products:", error);
      }
    };

    fetchVendorProducts();
  }, [vendorId]);

  if (products.length === 0) {
    return <p>No products found for this vendor.</p>;
  }

  return (
    <div className="vendor-products">
      <h2>Vendor Products</h2>
      {products.map((product) => (
        <div key={product._id} className="product-card">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <img src={product.image} alt={product.name} style={{ maxWidth: "200px" }} />
          <p><strong>Price:</strong> ${product.price}</p>

          {/* Display Reviews */}
          <h4>Customer Reviews</h4>
          {product.reviews.length > 0 ? (
            <ul>
              {product.reviews.map((review) => (
                <li key={review._id}>
                  <p><strong>{review.user_name}:</strong> {review.content}</p>
                  <p>⭐ {review.rating} / 5</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default VendorreviewProducts;
