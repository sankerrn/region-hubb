import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Styles from "./ProductDetails.module.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [averageRating, setAverageRating] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState([]);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        // Fetch product details
        const productRes = await fetch(`http://127.0.0.1:5000/product/${id}`);
        if (!productRes.ok) throw new Error("Failed to fetch product details");
        const productData = await productRes.json();
        setProduct(productData.product);
        setReviews(productData.reviews || []);

        // Fetch gallery images
        const galleryRes = await fetch(`http://127.0.0.1:5000/product-gallery/${id}`);
        if (galleryRes.ok) {
          const galleryData = await galleryRes.json();
          setGalleryImages(galleryData);
        }

        // Calculate average rating
        if (productData.reviews && productData.reviews.length > 0) {
          const avg = productData.reviews.reduce((sum, review) => sum + (review.count || 0), 0) / 
                     productData.reviews.length;
          setAverageRating(avg);
        }
      } catch (err) {
        console.error("Error fetching product details:", err);
        setMessage("Unable to load product details. Please try again later.");
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      const user_id = sessionStorage.getItem("userId");
      if (!user_id) {
        setMessage("Please log in to add items to the cart.");
        return;
      }

      const response = await fetch("http://127.0.0.1:5000/cart/insert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: id, qty: quantity, user_id }),
      });

      const result = await response.json();
      if (response.ok) {
        setMessage("Added to cart!");
      } else {
        setMessage(result.message || "Error adding to cart.");
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      setMessage("Error adding to cart. Try again.");
    }
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    navigate("/user/cart");
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % (galleryImages.length || 1)
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex - 1 + (galleryImages.length || 1)) % (galleryImages.length || 1)
    );
  };

  const selectImage = (index) => {
    setCurrentImageIndex(index);
  };

  if (!product) return <p className={Styles.loading}>Loading...</p>;

  const currentImage = galleryImages[currentImageIndex]?.gallery_photo || product.image || "/default-image.jpg";

  return (
    <div className={Styles.mainContainer}>
      {/* Product Details Section */}
      <div className={Styles.container}>
        <div className={Styles.imageSection}>
          <div className={Styles.mainImageContainer}>
            <img
              src={currentImage}
              alt={product.name || "Product Image"}
              className={Styles.productImage}
            />
            {galleryImages.length > 1 && (
              <>
                <button 
                  onClick={prevImage} 
                  className={`${Styles.imageNavButton} ${Styles.prevButton}`}
                >
                  &lt;
                </button>
                <button 
                  onClick={nextImage} 
                  className={`${Styles.imageNavButton} ${Styles.nextButton}`}
                >
                  &gt;
                </button>
              </>
            )}
          </div>
          
          {/* Thumbnail Gallery */}
          {galleryImages.length > 1 && (
            <div className={Styles.thumbnailGallery}>
              {galleryImages.map((image, index) => (
                <img
                  key={index}
                  src={image.gallery_photo}
                  alt={`Thumbnail ${index + 1}`}
                  className={`${Styles.thumbnail} ${
                    index === currentImageIndex ? Styles.activeThumbnail : ""
                  }`}
                  onClick={() => selectImage(index)}
                />
              ))}
            </div>
          )}
        </div>
        
        {/* Rest of your existing details section */}
        <div className={Styles.detailsSection}>
        <h2 className={Styles.productTitle}>{product.name}</h2>
          
          {/* Price and Offer Section */}
          <div className={Styles.priceSection}>
            <p className={Styles.productPrice}>₹{product.price}</p>
            <p className={Styles.productOffer}>₹{product.offer}</p>

          </div>
          
          {/* Average Rating */}
          {averageRating > 0 && (
            <div className={Styles.ratingSection}>
              <div className={Styles.averageRating}>
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={i < Math.round(averageRating) ? Styles.starFilled : Styles.starEmpty}
                  >
                    ★
                  </span>
                ))}
           
                <span className={Styles.ratingText}>({averageRating.toFixed(1)})</span>
              </div>
              <span className={Styles.reviewCount}>{reviews.length} reviews</span>
            </div>
          )}
          
          {/* Product Details */}
          {product.details && (
            <div className={Styles.detailsContainer}>
              <h3 className={Styles.detailsHeading}>Product Details</h3>
              <p className={Styles.productDetails}>{product.details}</p>
            </div>
          )}
          
          {/* Product Description */}
          {product.description && (
            <div className={Styles.descriptionContainer}>
              <h3 className={Styles.descriptionHeading}>Description</h3>
              <p className={Styles.productDescription}>{product.description}</p>
            </div>
          )}
          
          {/* Quantity Selector */}
          <div className={Styles.quantitySelector}>
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.stock || 1}
              value={quantity}
              onChange={(e) => setQuantity(Math.min(Number(e.target.value), product.stock || 1))}
              className={Styles.quantityInput}
            />
          </div>
          
          {/* Action Buttons */}
          <div className={Styles.actionButtons}>
            <button onClick={handleAddToCart} className={Styles.addToCart}>
              Add to Cart
            </button>
            <button onClick={handleBuyNow} className={Styles.buyNow}>
              Buy Now
            </button>
          </div>
          
          {message && (
            <p className={message.includes("Error") ? Styles.errorMessage : Styles.successMessage}>
              {message}
            </p>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className={Styles.reviewsContainer}>
        <h2 className={Styles.reviewsHeader}>Customer Reviews</h2>
        {reviews.length === 0 ? (
          <div className={Styles.noReviews}>
            <p>No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          <div className={Styles.reviewsGrid}>
            {reviews.map((review) => (
              <div key={review._id} className={Styles.reviewCard}>
                <div className={Styles.reviewHeader}>
                  <div className={Styles.userInfo}>
                    <div className={Styles.avatar}>
                      {review.user?.user_name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div>
                      <h4 className={Styles.userName}>{review.user?.user_name || "Anonymous"}</h4>
                      <div className={Styles.rating}>
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={i < (review.count || 0) ? Styles.starFilled : Styles.starEmpty}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className={Styles.reviewDate}>
                    {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ""}
                  </span>
                </div>
                <p className={Styles.reviewContent}>{review.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;