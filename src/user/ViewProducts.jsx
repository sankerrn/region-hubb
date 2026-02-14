import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaShoppingBag } from "react-icons/fa";
import Styles from "./ViewProducts.module.css";

const ViewProducts = ({ userLocation }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [sortOption, setSortOption] = useState("distance");
  const navigate = useNavigate();

  // Fetch current location
  useEffect(() => {
    const fetchCurrentLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setCurrentLocation({ latitude, longitude });
          },
          (error) => {
            console.error("Error getting current location:", error);
            setError("Unable to fetch current location. Please enable location services.");
          }
        );
      } else {
        setError("Geolocation is not supported by this browser.");
      }
    };

    fetchCurrentLocation();
  }, []);

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://127.0.0.1:5000/categories");
        if (!response.ok) throw new Error("Failed to fetch categories");
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch and sort products
  useEffect(() => {
    if (!currentLocation) return;

    const fetchAndSortProducts = async () => {
      try {
        setIsLoading(true);
        let url = `http://127.0.0.1:5000/nearby-products?latitude=${currentLocation.latitude}&longitude=${currentLocation.longitude}`;
        
        if (activeCategory) {
          url += `&category=${activeCategory}`;
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch nearby products");
        const data = await response.json();
        
        // Sort products based on current sort option
        const sortedProducts = sortProducts(data, sortOption);
        setProducts(sortedProducts);
        setFilteredProducts(sortedProducts);
      } catch (error) {
        console.error("Error fetching nearby products:", error);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAndSortProducts();
  }, [currentLocation, activeCategory, sortOption]);

  // Product sorting function
  const sortProducts = (products, option) => {
    const sorted = [...products];
    switch(option) {
      case 'price_asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'distance':
      default:
        return sorted.sort((a, b) => (a.distance || Infinity) - (b.distance || Infinity));
    }
  };

  const handleCategoryClick = (categoryName) => {
    setActiveCategory(categoryName === activeCategory ? null : categoryName);
  };

  const handleAddToCart = async (e, productId) => {
    e.stopPropagation(); // Prevents triggering the product navigation

    try {
      const userId = "your_user_id_here"; // Replace with actual user ID from state/context
      const quantity = 1; // Default quantity is 1

      const response = await fetch("http://127.0.0.1:5000/cart/insert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          product_id: productId,
          qty: quantity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add to cart");
      }

      alert("Item added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert(error.message);
    }
  };

  if (isLoading) {
    return (
      <div className={Styles.loadingContainer}>
        <div className={Styles.loadingSpinner}></div>
        <p>Loading nearby drops...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={Styles.errorContainer}>
        <p>{error}</p>
        <button 
          className={Styles.retryButton}
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className={Styles.container}>
      {/* Category Filter Section */}
      <div className={Styles.filterSection}>
        <div className={Styles.categoryFilter}>
          <div
            className={`${Styles.filterItem} ${!activeCategory ? Styles.activeFilter : ''}`}
            onClick={() => handleCategoryClick(null)}
          >
            All
          </div>
          {categories.map((category) => (
            <div
              key={category._id}
              className={`${Styles.filterItem} ${activeCategory === category.category_name ? Styles.activeFilter : ''}`}
              onClick={() => handleCategoryClick(category.category_name)}
            >
              {category.category_name}
            </div>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <section className={Styles.featured}>
        <h2 className={Styles.sectionTitle}>
          {activeCategory ? `${activeCategory} Nearby` : "Nearby Drops"}
        </h2>
        
        <div className={Styles.productGrid}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product._id}
                className={Styles.productCard}
                onClick={() => navigate(`/user/product/${product._id}`)}
              >
                <div className={Styles.productImage}>
                  <img
                    src={product.firstImage || "/yeezy-default.jpg"}
                    alt={product.name}
                    className={Styles.productImg}
                    loading="lazy"
                  />
                  <div className={Styles.distanceBadge}>
                    <FaMapMarkerAlt /> {product.distance ? `${product.distance.toFixed(1)}km` : "N/A"}
                  </div>
                </div>
                <div className={Styles.productInfo}>
                  <h4 className={Styles.productName}>{product.name}</h4>
                  <div className={Styles.priceContainer}>
                    <span className={Styles.price}>₹{product.price}</span>
                    <button 
                      className={Styles.cartButton}
                      onClick={(e) => handleAddToCart(e, product._id)}
                    >
                      <FaShoppingBag />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className={Styles.noProducts}>
              <p>{activeCategory ? `No ${activeCategory} drops nearby` : "No nearby drops found"}</p>
              <button 
                className={Styles.exploreButton}
                onClick={() => setActiveCategory(null)}
              >
                Explore All
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ViewProducts;
