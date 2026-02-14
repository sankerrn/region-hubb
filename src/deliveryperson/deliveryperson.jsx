import React from "react";
import DeliveryRoutes from "../routes/DeliveryRoutes";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

const DeliveryPerson = () => {
  return (
    <div>
      <Navbar />
      <DeliveryRoutes />
      <Footer />
    </div>
  );
};

export default DeliveryPerson;