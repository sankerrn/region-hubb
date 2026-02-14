import React from 'react'
import { Route, Routes } from 'react-router-dom';
import ViewProducts from '../user/ViewProducts';
import AddAddress from '../user/addaddress';
import ProductDetails from '../user/ProductDetails';
import CartPage from '../user/CartPage';
import SearchResults from '../user/SearchResults';
import PaymentForm from '../user/PaymentForm';
import OrderProducts from '../user/OrderProducts';
import ComplaintForm from '../user/complaintform';
import ComplaintStatusPage from '../user/complaintstatus';
import UserProfile from '../user/myprofile';

const UserRoutes = () => {
  const userId = sessionStorage.getItem("userId");

  return (
    <Routes>
      <Route path="/search" element={<SearchResults />} />
      <Route path="/viewproducts" element={<ViewProducts />} />
      <Route path="/addaddress" element={<AddAddress userId={userId} />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/payment" element={<PaymentForm />} />
      <Route path="/myprofile" element={<UserProfile />} />
      <Route path="/complaint/:cartId" element={<ComplaintForm />} />
      <Route path="/orders/products" element={<OrderProducts />} />
      <Route path="/complaintstatus" element={<ComplaintStatusPage />} />
    </Routes>
  );
}

export default UserRoutes;