import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const VendorProductCharts = ({ vendorId }) => {
  const [productData, setProductData] = useState([]);
  const [selectedInfo, setSelectedInfo] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/vendor/${vendorId}/top-products`)
      .then(res => {
        setProductData(res.data);
      })
      .catch(err => {
        console.error("Error fetching chart data:", err);
      });
  }, [vendorId]);

  const labels = productData.map(p => p.productName);
  const sales = productData.map(p => p.totalSales);
  const backgroundColors = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
    '#9966FF', '#FF9F40'
  ];

  const pieData = {
    labels,
    datasets: [{
      data: sales,
      backgroundColor: backgroundColors
    }]
  };

  const barData = {
    labels,
    datasets: [{
      label: 'Total Sales ₹',
      data: sales,
      backgroundColor: backgroundColors
    }]
  };

  const pieOptions = {
    onClick: (evt, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        setSelectedInfo(productData[index]);
      }
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  const barOptions = {
    onClick: (evt, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        setSelectedInfo(productData[index]);
      }
    },
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <div className="w-full max-w-screen-lg mx-auto px-4">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">Top Selling Products</h2>

      <div className="flex flex-wrap justify-center gap-4">
        {/* Pie Chart */}
        <div className="w-full sm:w-[48%] h-64 p-3 border rounded shadow-sm bg-white">
          <h3 className="text-center font-semibold text-sm mb-1">Pie Chart</h3>
          <div className="h-full">
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>

        {/* Bar Chart */}
        <div className="w-full sm:w-[48%] h-64 p-3 border rounded shadow-sm bg-white">
          <h3 className="text-center font-semibold text-sm mb-1">Bar Chart</h3>
          <div className="h-full">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Product Info */}
      {selectedInfo && (
        <div className="mt-4 p-4 border rounded bg-gray-100 text-sm sm:text-base shadow-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-center mb-2">{selectedInfo.productName}</h3>
          <div className="grid sm:grid-cols-2 gap-2 text-center sm:text-left">
            <p>🛒 Total Buys: {selectedInfo.totalSales}</p>
            <p>💰 Price: ₹{selectedInfo.price}</p>
            <p>📈 Revenue: <strong>₹{selectedInfo.totalSales * selectedInfo.price}</strong></p>
            <p>🆔 Product ID: {selectedInfo.productId}</p>
          </div>
          {selectedInfo.productImage ? (
            <img
              src={selectedInfo.productImage}
              alt={selectedInfo.productName}
              className="mx-auto mt-3 max-h-40 object-contain rounded"
            />
          ) : (
            <p className="text-gray-500 text-center mt-3">No image available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default VendorProductCharts;
