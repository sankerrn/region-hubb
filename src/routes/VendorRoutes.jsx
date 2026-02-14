import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ProductForm from '../vendor/pages/Products/ProductForm';
import GalleryForm from '../vendor/pages/Products/UploadImage';
import StockForm from '../vendor/pages/Products/StockForm';
import VendorCategories from '../vendor/pages/Products/VendorCategories';
import ProductDetails from '../vendor/pages/Products/ProductDetails';
import Products from '../vendor/pages/Products/Products';
import VendorProducts from '../vendor/vieworders';
import VendorPieChart from '../vendor/vendorpiechart';
import VendorSalesReport from '../vendor/vendorreport';
import VendorYearlyReport from '../vendor/yearwise';
import VendorProfile from '../vendor/pages/vendorprofile';

const VendorRoutes = () => {
  const vendorId = sessionStorage.getItem("vendorId");

  return (
    <Routes>
      <Route path='add-product' element={<ProductForm vendorId={vendorId} />} />
      <Route path='upload-gallery' element={<GalleryForm />} />
      <Route path='add-stock' element={<StockForm />} />
      <Route path='categories' element={<VendorCategories />} />
      <Route path='product-details/:productId' element={<ProductDetails />} />
      <Route path='products' element={<Products />} />
      <Route path='vieworders' element={<VendorProducts />} />
      <Route path='myprofile' element={<VendorProfile />} />
      <Route path='piechart' element={<VendorPieChart vendorId={vendorId} />} />
      <Route path='report' element={<VendorSalesReport vendorId={vendorId} />} />
      <Route path='yearly' element={<VendorYearlyReport vendorId={vendorId} />} />

      {/* Add other routes as needed */}
    </Routes>
  );
}

export default VendorRoutes;