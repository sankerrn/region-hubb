import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import AvailableOrders from "../deliveryperson/AvailableOrders";
import OrderDetails from "../deliveryperson/orderdetails";
import DeliveryPersonProfile from "../deliveryperson/myprofile";
import DeliveryOrdersView from "../deliveryperson/deliview";

const DeliveryRoutes = () => {
  const deliveryPersonId = sessionStorage.getItem("deliveryPersonId"); // ✅ consistent now



  return (
    <Routes>
      <Route path="/orders" element={<AvailableOrders />} />
      <Route path="/myprofile" element={<DeliveryPersonProfile deliveryPersonId={deliveryPersonId} />} />
      <Route path="/order-details/:orderId" element={<OrderDetails />} />
      <Route path="/deliveries" element={<DeliveryOrdersView />} />
      </Routes>
  );
};

export default DeliveryRoutes;
