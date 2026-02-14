import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./AvailableOrders.module.css";

const AvailableOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchAvailableOrders = async () => {
    try {
      const response = await axios.get("http://localhost:5000/orders/status/2");

      if (response.data && response.data.length > 0) {
        setOrders(response.data);
        setError(null);
      } else {
        setOrders([]);
        setError("No available orders found.");
      }
    } catch (err) {
      console.error("Error fetching available orders:", err);
      setError("Failed to fetch available orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const acceptOrder = async (orderId) => {
    try {
      const deliveryPersonId = sessionStorage.getItem("deliveryPersonId");

      if (!deliveryPersonId) {
        alert("Delivery person ID not found. Please log in again.");
        navigate("/guest/delivery-login");
        return;
      }

      const response = await axios.put(
        `http://localhost:5000/delivery/orders/accept/${orderId}`,
        {
          status: "3",
          delivery_boy_id: deliveryPersonId, // was deliveryBoyId
        }
      );
      if (response.status === 200) {
        alert("Order accepted successfully!");
        navigate(`/delivery/order-details/${orderId}`);
      }
    } catch (err) {
      console.error("Error accepting order:", err);
      alert("Failed to accept the order. Please try again.");
    }
  };

  useEffect(() => {
    const deliveryPersonId = sessionStorage.getItem("deliveryPersonId");
    if (!deliveryPersonId) {
      alert("You are not logged in. Please log in to continue.");
      navigate("/login");
      return;
    }

    fetchAvailableOrders();
  }, [navigate]);

  if (loading) return <div className={styles.loading}>Loading...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Available Orders</h1>
      <div className={styles.ordersList}>
        {orders.map((order) => (
          <div key={order._id} className={styles.orderCard}>
            <h2 className={styles.orderId}>Order ID: {order._id}</h2>

            <div className={styles.userDetails}>
              <h3>User Details</h3>
              <p>Name: {order.user?.user_name || "N/A"}</p>
              <p>Email: {order.user?.user_email || "N/A"}</p>
            </div>

            <div className={styles.addressDetails}>
              <h3>Delivery Address</h3>
              {/* Fixed address display - no array access */}
<p>{order.address?.content || "N/A"}</p>
            </div>

            <div className={styles.cartItems}>
              <h3>Cart Items</h3>
              {order.cartItems?.length > 0 ? (
                order.cartItems.map((item) => (
                  <div key={item._id} className={styles.cartItem}>
                    <p>Product: {item.product?.name || "N/A"}</p>
                    <p>Quantity: {item.qty }</p>
                    <p>Price: ₹{item.cart_price}</p>
                  </div>
                ))
              ) : (
                <p>No cart items found.</p>
              )}
            </div>

            <p className={styles.orderAmount}>
  Order Amount: ₹
  {order.cartItems?.reduce((total, item) => total + (item.cart_price || 0), 0)}
</p>

            <button
              className={styles.acceptButton}
              onClick={() => acceptOrder(order._id)}
            >
              Accept Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvailableOrders;