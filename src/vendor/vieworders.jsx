import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./VendorProducts.module.css";

const VendorProducts = () => {
  const [vendorOrders, setVendorOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const vendorId = sessionStorage.getItem("vendorId");

  useEffect(() => {
    const fetchVendorOrders = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/vendor-products-with-order/${vendorId}`
        );
        setVendorOrders(response.data.vendorOrders);
      } catch (error) {
        console.error("Error fetching vendor orders:", error);
      } finally {
        setLoading(false);
      }
    };

    if (vendorId) {
      fetchVendorOrders();
    }
  }, [vendorId]);

  const statusMap = {
    "1": "Processing",
    "2": "Ready to Pickup",
    "3": "Accepted by Delivery Person",
    "4": "Collected",
    "5": "Delivered"
  };

  const getStatusClass = (status) => {
    const statusClassMap = {
      "1": "status-processing",
      "2": "status-ready",
      "3": "status-accepted",
      "4": "status-collected",
      "5": "status-delivered",
    };
    return styles[statusClassMap[status] || "status-unknown"];
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No date available";
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Your Product Orders</h2>
      
      {loading ? (
        <div className={styles.loading}>Loading your orders...</div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {vendorOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order.order?._id?.slice(-6) || "N/A"}</td>
                  <td>{order.product?.name || "No product name"}</td>
                  <td>{order.qty}</td>
                  <td>{order.user?.user_name || "Anonymous"}</td>
                  <td className={`${styles.statusBadge} ${getStatusClass(order.order?.status)}`}>
                    {statusMap[order.order?.status] || "Unknown"}
                  </td>
                  <td>
                    <button className={styles.detailsButton} onClick={() => setSelectedOrder(order)}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedOrder && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <span className={styles.orderId}>Order #{selectedOrder.order?._id?.slice(-6)}</span>
              <button className={styles.closeButton} onClick={() => setSelectedOrder(null)}>&times;</button>
            </div>
            <div className={styles.modalBody}>
              <p><strong>Product:</strong> {selectedOrder.product?.name}</p>
              <p><strong>Quantity:</strong> {selectedOrder.qty}</p>
              <p><strong>Total Price:</strong> ${selectedOrder.cart_price?.toFixed(2)}</p>
              <p><strong>Customer:</strong> {selectedOrder.user?.user_name} ({selectedOrder.user?.user_email})</p>
              <p><strong>Shipping Address:</strong> {selectedOrder.address?.content || "No address provided"}</p>
              <p><strong>Order Date:</strong> {formatDate(selectedOrder.order?.date)}</p>
              <p><strong>Status:</strong> <span className={`${styles.statusBadge} ${getStatusClass(selectedOrder.order?.status)}`}>{statusMap[selectedOrder.order?.status] || "Unknown"}</span></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorProducts;
