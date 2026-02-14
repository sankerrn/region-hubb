import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import styles from "./OrderDetails.module.css";
import { FaCheck } from "react-icons/fa";

const OrderDetails = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [collectedConfirmed, setCollectedConfirmed] = useState(false);
  const [deliveredConfirmed, setDeliveredConfirmed] = useState(false);

  const fetchOrderDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/orders/${orderId}`);
      setOrder(response.data);
    } catch (err) {
      console.error("Error fetching order details:", err);
      setError("Failed to fetch order details.");
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (status) => {
    try {
      await axios.put(`http://localhost:5000/orders/update/${orderId}`, { status });

      if (status === "4") {
        setCollectedConfirmed(true);
        setTimeout(() => setCollectedConfirmed(false), 2000);
      } else {
        setDeliveredConfirmed(true);
        setTimeout(() => setDeliveredConfirmed(false), 2000);
      }

      fetchOrderDetails();
    } catch (err) {
      console.error("Error updating order status:", err);
      alert("Failed to update status.");
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  if (loading) return <div className={styles.loading}>Loading...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!order) return <div className={styles.error}>Order not found</div>;

  return (
    <div className={styles.container}>
      <h1>Order #{order._id.slice(-6)}</h1>

      <div className={styles.section}>
        <h3>Customer</h3>
        <p>{order.user?.user_name || "N/A"}</p>
        <p>{order.user?.user_email || "N/A"}</p>
      </div>

      <div className={styles.section}>
        <h3>Delivery Address</h3>
        <p>{order.address?.content || "N/A"}</p>
        </div>

      <div className={styles.section}>
        <h3>Vendor</h3>
        <p>{order.vendor?.vendor_name || "N/A"}</p>
      </div>

      <div className={styles.section}>
        <h3>Items</h3>
        {order.cartItems?.map((item) => (
          <div key={item._id} className={styles.item}>
            <span>{item.product?.name || "N/A"} x {item.qty}</span>
            <span>₹{item.cart_price}</span>
          </div>
        ))}
        <div className={styles.total}>
          <strong>Total:</strong> ₹{order.order_amount || "N/A"}
        </div>
      </div>

      <div className={styles.statusActions}>
        <button
          onClick={() => updateOrderStatus("4")}
          className={`${styles.actionBtn} ${collectedConfirmed ? styles.confirmed : ""}`}
          disabled={collectedConfirmed}
        >
          {collectedConfirmed ? (
            <span className={styles.tickAnimation}>
              <FaCheck />
            </span>
          ) : (
            "Mark Collected"
          )}
        </button>
        <button
          onClick={() => updateOrderStatus("5")}
          className={`${styles.actionBtn} ${deliveredConfirmed ? styles.confirmed : ""}`}
          disabled={deliveredConfirmed}
        >
          {deliveredConfirmed ? (
            <span className={styles.tickAnimation}>
              <FaCheck />
            </span>
          ) : (
            "Mark Delivered"
          )}
        </button>
      </div>
    </div>
  );
};

export default OrderDetails;