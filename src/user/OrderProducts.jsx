import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Styles from "./OrderProductsView.module.css";

const OrderProducts = () => {
  const navigate = useNavigate();
  const [orderProducts, setOrderProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviewContent, setReviewContent] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const userId = sessionStorage.getItem("userId");

  // Yeezy-style status labels
  const statusLabels = {
    "2": "AWAITING PICKUP",
    "3": "IN TRANSIT",
    "4": "ARRIVING",
    "5": "DELIVERED",
  };

  // Monochromatic color scheme with bold accents
  const statusColors = {
    "2": "#FFD700", // Gold/Yellow for "Waiting to Pickup" - attention needed
    "3": "#FFA500", // Orange for "Order Picked Up" - in progress
    "4": "#32CD32", // Lime Green for "Arriving Soon" - on its way
    "5": "#000000", // Black for "Delivered" - completed (maintaining Yeezy's signature black)
  };

  useEffect(() => {
    const fetchOrderProducts = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:5000/user/orders/products?user_id=${userId}`);
        const data = await response.json();

        if (response.ok) {
          setOrderProducts(data);
        } else {
          setMessage(data.message || "Failed to fetch order products.");
        }
      } catch (err) {
        console.error("Error fetching order products:", err);
        setMessage("An error occurred. Please try again.");
      }
    };

    fetchOrderProducts();
  }, [userId]);

  const handleWriteReview = (productId) => {
    fetch("http://127.0.0.1:5000/user/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: userId,
        product_id: productId,
        content: reviewContent,
        count: reviewRating,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message || "Review submitted successfully.");
        setSelectedProduct(null);
        setReviewContent("");
        setReviewRating(5);
      })
      .catch((err) => {
        console.error("Error submitting review:", err);
        alert("Failed to submit review. Please try again.");
      });
  };

  const handleNavigateToComplaint = (cartId) => {
    navigate(`/user/complaint/${cartId}`);
  };

  if (message) {
    return <div className={Styles.messageContainer}>{message}</div>;
  }

  if (orderProducts.length === 0) {
    return (
      <div className={Styles.emptyState}>
        <div className={Styles.emptyTitle}>NO ORDERS</div>
        <div className={Styles.emptySubtitle}>Your collection is empty</div>
      </div>
    );
  }

  return (
    <div className={Styles.container}>
      <div className={Styles.header}>
        <div className={Styles.heading}>YOUR COLLECTION</div>
        <div className={Styles.subheading}>ORDER HISTORY</div>
      </div>

      <div className={Styles.ordersGrid}>
      {[...orderProducts]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .map((order) => (
          <div key={order._id} className={Styles.orderCard}>
            <div className={Styles.orderHeader}>
              <div className={Styles.orderId}>REF: {order._id.slice(-6).toUpperCase()}</div>
              <div 
                className={Styles.orderStatus}
                style={{ color: statusColors[order.status] }}
              >
                {statusLabels[order.status] || "STATUS UNKNOWN"}
              </div>
            </div>

            <div className={Styles.orderDates}>
              <div className={Styles.dateItem}>
                <span className={Styles.dateLabel}>CREATED</span>
                <span>{new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
              <div className={Styles.dateItem}>
                <span className={Styles.dateLabel}>EST. DELIVERY</span>
                <span>{new Date(order.delivery_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            </div>

            <div className={Styles.productsContainer}>
              {order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className={Styles.productCard}
                  onClick={() => setSelectedProduct({ ...item, orderStatus: order.status })}
                >
                  <div className={Styles.productImageContainer}>
                    <img
                      src={item.gallery_image?.gallery_photo || "/default-image.jpg"}
                      alt={item.product.name}
                      className={Styles.productImage}
                    />
                  </div>
                  <div className={Styles.productInfo}>
                    <div className={Styles.productName}>{item.product.name.toUpperCase()}</div>
                    <div className={Styles.productDetails}>
                      <span>₹{item.product.price}</span>
                      <span className={Styles.productQty}>QTY: {item.qty}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={Styles.orderTotal}>
              <span>TOTAL</span>
              <span>₹{order.cartItems.reduce((sum, item) => sum + item.cart_price, 0)}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className={Styles.productModal}>
          <div className={Styles.modalContent}>
            <button 
              onClick={() => setSelectedProduct(null)} 
              className={Styles.closeButton}
            >
              ✕
            </button>

            <div className={Styles.modalImageContainer}>
              <img
                src={selectedProduct.gallery_image?.gallery_photo || "/default-image.jpg"}
                alt={selectedProduct.product.name}
                className={Styles.modalImage}
              />
            </div>

            <div className={Styles.modalDetails}>
              <div className={Styles.modalHeader}>
                <h2>{selectedProduct.product.name.toUpperCase()}</h2>
                <div className={Styles.modalPrice}>₹{selectedProduct.product.price}</div>
              </div>

              <div className={Styles.detailRow}>
                <span>QUANTITY</span>
                <span>{selectedProduct.qty}</span>
              </div>
              
              <div className={Styles.detailRow}>
                <span>TOTAL</span>
                <span>₹{selectedProduct.cart_price}</span>
              </div>

              {selectedProduct.orderStatus === "5" && (
                <>
                  <div className={Styles.reviewSection}>
                    <div className={Styles.sectionTitle}>ADD REVIEW</div>
                    
                    <div className={Styles.ratingContainer}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`${Styles.ratingStar} ${star <= reviewRating ? Styles.active : ''}`}
                          onClick={() => setReviewRating(star)}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    
                    <textarea
                      placeholder="Share your thoughts..."
                      className={Styles.reviewTextarea}
                      value={reviewContent}
                      onChange={(e) => setReviewContent(e.target.value)}
                    />
                    
                    <button
                      onClick={() => handleWriteReview(selectedProduct.product._id)}
                      className={Styles.reviewSubmit}
                    >
                      SUBMIT REVIEW
                    </button>
                  </div>

                  <div className={Styles.complaintButtonContainer}>
                    <button
                      onClick={() => handleNavigateToComplaint(selectedProduct._id)}
                      className={Styles.reviewSubmit}
                    >
                      FILE COMPLAINT
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderProducts;