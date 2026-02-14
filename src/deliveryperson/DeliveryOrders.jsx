import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./DeliveryOrders.module.css";

const DeliveryOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch orders with status "2"
  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:5000/delivery/orders/available");

      if (response.data.orders && response.data.orders.length > 0) {
        setOrders(response.data.orders);
      } else {
        setError("No orders found with status 2.");
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to fetch orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Accept an order and update its status to "3"
  const acceptOrder = async (orderId) => {
    try {
      const response = await axios.put(`http://localhost:5000/delivery/orders/accept/${orderId}`, {
        status: "3",
      });

      if (response.status === 200) {
        alert("Order accepted successfully!");
        // Refresh the orders list after accepting the order
        fetchOrders();
      }
    } catch (err) {
      console.error("Error accepting order:", err);
      alert("Failed to accept the order. Please try again.");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Available Orders</h1>
      {orders.length === 0 ? (
        <p className={styles.noOrders}>No orders found.</p>
      ) : (
        <div className={styles.ordersList}>
          {orders.map((order) => (
            <div key={order._id} className={styles.orderCard}>
              <h2 className={styles.orderId}>Order ID: {order._id}</h2>
              <div className={styles.userDetails}>
                <h3>User Details</h3>
                <p>Name: {order.user_id?.user_name}</p>
                <p>Email: {order.user_id?.user_email}</p>
              </div>
              <div className={styles.addressDetails}>
                <h3>Delivery Address</h3>
                <p>{order.address_id?.content}</p>
              </div>
              <div className={styles.cartItems}>
                <h3>Cart Items</h3>
                {order.cartItems.map((item) => (
                  <div key={item._id} className={styles.cartItem}>
                    <p>Product: {item.product_id?.name}</p>
                    <p>Quantity: {item.qty}</p>
                    <p>Price: ₹{item.cart_price}</p>
                  </div>
                ))}
              </div>
              <button
                className={styles.acceptButton}
                onClick={() => acceptOrder(order._id)}
              >
                Accept Order
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DeliveryOrders;