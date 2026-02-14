// VendorEarningsReport.jsx
import React, { useState } from 'react';
import styles from './MostSoldProduct.module.css';
import * as XLSX from 'xlsx'; // ✅ import xlsx

const VendorEarningsReport = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReport = async () => {
    if (!from || !to) return alert('Please select both dates');
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`http://localhost:5000/admin/vendors-report?from=${from}&to=${to}`);
      const data = await response.json();
      setVendors(data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Excel Download Function
  const downloadExcel = () => {
    if (vendors.length === 0) return;

    const flatData = [];

    vendors.forEach((vendor) => {
      vendor.productsSold.forEach((product) => {
        flatData.push({
          Vendor: vendor.vendorName,
          Address: vendor.vendorAddress,
          Latitude: vendor.vendorLat,
          Longitude: vendor.vendorLon,
          'Product Name': product.name,
          'Price (₹)': product.price,
          Quantity: product.quantity,
          'Total (₹)': product.total,
        });
      });
    });

    const worksheet = XLSX.utils.json_to_sheet(flatData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Vendor Report');

    XLSX.writeFile(workbook, `Vendor_Earnings_Report_${from}_to_${to}.xlsx`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Vendor Earnings Report</h2>
        <p className={styles.subtitle}>View earnings by vendor within a specific date range</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.dateSelector}>
          <label className={styles.dateLabel}>From</label>
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className={styles.dateInput}
          />
          <label className={styles.dateLabel}>To</label>
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className={styles.dateInput}
          />
          <button
            onClick={fetchReport}
            className={styles.generateButton}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Report'}
          </button>

          {/* ✅ Excel Download Button */}
          {vendors.length > 0 && (
            <button
              onClick={downloadExcel}
              className={styles.generateButton}
              style={{ marginLeft: '10px', backgroundColor: '#4caf50' }}
            >
              Download Excel
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Loading report data...</p>
        </div>
      )}

      {error && (
        <div className={styles.errorContainer}>
          <p className={styles.error}>{error}</p>
        </div>
      )}

      {vendors.length > 0 && (
        <div className={styles.reportContainer}>
          <div className={styles.summaryCard}>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Vendors</span>
              <span className={styles.summaryValue}>{vendors.length}</span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Total Earnings</span>
              <span className={styles.summaryValue}>
                ₹{vendors.reduce((sum, vendor) => sum + vendor.totalEarnings, 0).toFixed(2)}
              </span>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.reportTable}>
              <thead>
                <tr>
                  <th className={styles.vendorColumn}>Vendor</th>
                  <th className={styles.addressColumn}>Address</th>
                  <th className={styles.coordsColumn}>Coordinates</th>
                  <th className={styles.earningsColumn}>Earnings</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor, index) => (
                  <React.Fragment key={index}>
                    <tr className={styles.vendorRow}>
                      <td className={styles.vendorColumn}>
                        <div className={styles.vendorName}>{vendor.vendorName}</div>
                      </td>
                      <td className={styles.addressColumn}>
                        <div className={styles.vendorAddress}>{vendor.vendorAddress}</div>
                      </td>
                      <td className={styles.coordsColumn}>
                        <div className={styles.coordinates}>
                          <span className={styles.coord}>{vendor.vendorLat}</span>
                          <span className={styles.coord}>{vendor.vendorLon}</span>
                        </div>
                      </td>
                      <td className={styles.earningsColumn}>
                        <div className={styles.earningsAmount}>₹{vendor.totalEarnings.toFixed(2)}</div>
                      </td>
                    </tr>
                    <tr className={styles.productsRow}>
                      <td colSpan="4" className={styles.productsCell}>
                        <div className={styles.productsBox}>
                          <h4 className={styles.productsTitle}>Products Sold</h4>
                          <div className={styles.productsGrid}>
                            {vendor.productsSold.map((product, pIndex) => (
                              <div key={pIndex} className={styles.productCard}>
                                <div className={styles.productName}>{product.name}</div>
                                <div className={styles.productDetails}>
                                  <span>Price: ₹{product.price.toFixed(2)}</span>
                                  <span>Qty: {product.quantity}</span>
                                  <span className={styles.productTotal}>Total: ₹{product.total.toFixed(2)}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorEarningsReport;
