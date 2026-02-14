import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./DeliveryOrdersView.module.css"; // CSS module for styling

const DeliveryOrdersView = () => {
  const deliveryPersonId = sessionStorage.getItem("deliveryPersonId");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!deliveryPersonId) {
      alert("Please login first.");
      return;
    }

    axios
      .get(`http://localhost:5000/delivery/orders?deliveryPersonId=${deliveryPersonId}`)
      .then((res) => setOrders(res.data))
      .catch((err) => {
        console.error(err);
        alert("Failed to fetch orders");
      });
  }, [deliveryPersonId]);

  return (
    <div className={styles.container}>
      <h2>Delivered Orders</h2>
      {orders.length === 0 ? (
        <p>No delivered orders found.</p>
      ) : (
        <table className={styles.ordersTable}>
          <thead>
            <tr>
              <th>#</th>
              <th>Order ID</th>
              <th>User</th>
             
              <th>Amount</th>
              <th>Status</th>
              <th>Delivered On</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order._id}>
                <td>{index + 1}</td>
                <td>{order._id.slice(-5)}</td>
                <td>{order.user_id?.user_name || "N/A"}</td>
                
                <td>₹{order.order_amount.toFixed(2)}</td>
                <td>{order.status === '5' ? 'Delivered' : order.status}</td>
                <td>{new Date(order.updatedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DeliveryOrdersView;
