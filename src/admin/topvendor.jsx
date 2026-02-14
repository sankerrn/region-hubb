import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TopVendor.css"; // Import CSS styles

const TopVendor = () => {
  const [topVendor, setTopVendor] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/admin/top-vendor/yearly?v=2025")
      .then((res) => {
        setTopVendor(res.data);
      })
      .catch((err) => {
        console.error("Error fetching top vendor:", err);
      });
  }, []);

  return (
    <div className="top-vendor-container">
      <h2 className="vendor-title">Top Performing Vendor - 2025</h2>

      {topVendor && topVendor.vendor ? (
        <div className="vendor-card">
          <div className="vendor-info">
            <p><strong>Name:</strong> {topVendor.vendor.vendor_name}</p>
            <p><strong>Address:</strong> {topVendor.vendor.vendor_address}</p>
            <p><strong>Latitude:</strong> {topVendor.vendor.vendor_lat}</p>
            <p><strong>Longitude:</strong> {topVendor.vendor.vendor_lon}</p>
            <p><strong>Total Revenue:</strong> ₹{topVendor.totalRevenue}</p>
          </div>

          {topVendor.topProduct && (
            <div className="product-info">
              <h4>Most Sold Product</h4>
              <p><strong>Name:</strong> {topVendor.topProduct.name}</p>
              <p><strong>Sold:</strong> {topVendor.topProduct.totalQty} units</p>
              <p><strong>Revenue:</strong> ₹{topVendor.topProduct.totalRevenue}</p>
            </div>
          )}
        </div>
      ) : (
        <p className="loading-text">Loading top vendor...</p>
      )}
    </div>
  );
};

export default TopVendor;
