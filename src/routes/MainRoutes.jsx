import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Admin from '../admin/App';
import Vendor from '../vendor/App';
import Guest from '../guest/Guest';
import LandingPage from '../guest/pages/LandingPage/LandingPage';
import User from '../user/user';
import DeliveryPerson from '../deliveryperson/deliveryperson';

const MainRoutes = () => {
  return (
    <Routes>
      <Route path='/admin/*' element={<Admin />} />
      <Route path='/vendor/*' element={<Vendor />} />
      <Route path='/*' element={<LandingPage />} />
      <Route path='/guest/*' element={<Guest />} />
      <Route path='/user/*' element={<User />} />
      <Route path='/delivery/*' element={<DeliveryPerson />} />

    </Routes>
  );
}

export default MainRoutes;