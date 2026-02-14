import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './VendorYearlyReport.module.css';

const VendorYearlyReport = ({ vendorId }) => {
  const [yearlySales, setYearlySales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchYearlySales = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/vendor/${vendorId}/sales/yearly`);
        setYearlySales(res.data);
      } catch (err) {
        console.error("Error fetching yearly vendor sales:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchYearlySales();
  }, [vendorId]);

  const totalRevenue = yearlySales.reduce((sum, item) => sum + item.totalRevenue, 0);

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (yearlySales.length === 0) return <p className={styles.empty}>📉 No yearly sales data found.</p>;

  return (
    <div className={styles.reportContainer}>
      <h2 className={styles.heading}>📊 Yearly Sales Report</h2>
      <p className={styles.totalRevenue}>💰 Total Earnings: ₹{totalRevenue.toLocaleString()}</p>

      {yearlySales.map((item, index) => (
        <div key={index} className={styles.card}>
          <h3>{item._id.productName} ({item._id.year})</h3>
          <p><strong>Price:</strong> ₹{item._id.price}</p>
          <p><strong>Total Quantity Sold:</strong> {item.totalQty}</p>
          <p><strong>Total Revenue:</strong> ₹{item.totalRevenue}</p>

          <details className={styles.orders}>
            <summary>View Orders</summary>
            <ul>
              {item.orders.map((order, idx) => (
                <li key={idx}>
                  <strong>Order ID:</strong> #{order.orderId} | 
                  <strong> Date:</strong> {new Date(order.date).toLocaleDateString()}
                </li>
              ))}
            </ul>
          </details>
        </div>
      ))}
    </div>
  );
};

export default VendorYearlyReport;
