import React, { useState } from 'react';
import axios from 'axios';
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import './VendorSalesReport.css';

const VendorSalesReport = ({ vendorId }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sales, setSales] = useState([]);

  const fetchSales = async () => {
    if (!startDate || !endDate) return alert("Select both dates");

    try {
      const res = await axios.get(`http://localhost:5000/vendor/${vendorId}/sales`, {
        params: { start: startDate, end: endDate }
      });
      setSales(res.data);
    } catch (error) {
      console.error("Error fetching vendor sales:", error);
    }
  };

  const downloadExcel = () => {
    if (sales.length === 0) return alert("No data to download");

    const excelData = sales.map(item => ({
      Product: item.productName,
      Price: item.price,
      Quantity: item.qty,
      Total: item.price * item.qty,
      OrderID: item.orderId,
      Date: new Date(item.orderDate).toLocaleDateString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sales Report");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const dataBlob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(dataBlob, "Vendor_Sales_Report.xlsx");
  };

  const totalEarnings = sales.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="sales-container">
      <h2 className="sales-title">Sales Report Between Dates</h2>

      <div className="sales-date-inputs">
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
        <button onClick={fetchSales}>Get Sales</button>
        <button onClick={downloadExcel} disabled={sales.length === 0}>Download Excel</button>
      </div>

      {sales.length > 0 ? (
        <>
          <div className="sales-table-container">
            <table className="sales-table">
              <thead>
                <tr>
                  <th>🛍 Product</th>
                  <th>💰 Price</th>
                  <th>📦 Qty</th>
                  <th>💸 Total</th>
                  <th>🆔 Order ID</th>
                  <th>🗓 Date</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.productName}</td>
                    <td>₹{item.price}</td>
                    <td>{item.qty}</td>
                    <td>₹{item.price * item.qty}</td>
                    <td>{item.orderId?.slice(-5)}</td>
                    <td>{new Date(item.orderDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="total-earnings">
            💰 <strong>Total Earnings:</strong> ₹{totalEarnings.toLocaleString()}
          </div>
        </>
      ) : (
        <p className="no-sales">No sales data to display.</p>
      )}
    </div>
  );
};

export default VendorSalesReport;
