import React from 'react';
import { Route, Routes } from 'react-router-dom';
import InsertCategory from '../admin/pages/Category/InsertCategory';
import VendorRequests from '../admin/pages/VendorRequest/VendorRequests';
import SeeVendors from '../admin/pages/VendorRequest/SeeVendors';
import AdminDeliveryRequests from '../admin/pages/Delivery/Deliveryrequest';
import SeeDeliveryPersons from '../admin/pages/Delivery/SeeDeliverypersons';
import AdminComplaintsPage from '../admin/pages/Complaints';
import TopVendor from '../admin/topvendor';
import VendorEarningsReport from '../admin/mostsold';
// import Dashboard from '../admin/pages/Dashboard';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path='insertcategory' element={<InsertCategory />} />
      <Route path='vendorrequests' element={<VendorRequests />} />
      <Route path='see-vendors' element={<SeeVendors />} />
      <Route path='see-deliveryboys' element={<SeeDeliveryPersons />} />
      <Route path='delivery-request' element={<AdminDeliveryRequests />} />
      <Route path='user-complaints' element={<AdminComplaintsPage />} />
      <Route path="top-vendor" element={<TopVendor />} />
      <Route path="dashboard" element={<VendorEarningsReport />} />
      

    </Routes>
  );
}
export default AdminRoutes;