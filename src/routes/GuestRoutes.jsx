import React from "react";
import { Routes, Route } from "react-router-dom";
import VendorForm from "../guest/pages/VendorForm/VendorForm";
import VendorLogin from "../guest/pages/VendorLogin/VendorLogin";
import AdminLogin from "../admin/pages/AdminLogin";
import DeliveryPersonRequest from "../guest/DeliveryPersonRequest";
import Signup from "../guest/pages/user signup/signup";
import Login from "../guest/pages/user signup/userlogin";
import DeliveryLogin from "../guest/pages/deliverylogin/deliverylogin";

const GuestRoutes = () => {
  return (
    <Routes>
      <Route path="/vendor-request" element={<VendorForm />} />
      <Route path="/vendor-login" element={<VendorLogin />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/user-signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/delivery-request" element={< DeliveryPersonRequest/>} />
      <Route path="/delivery-login" element={< DeliveryLogin/>} />

      
    </Routes>
  );
};

export default GuestRoutes;