import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import GuestRoutes from "../routes/GuestRoutes";
import styles from "./Guest.module.css";

const Guest = () => {
  return (
    <div className={styles.container}>
      <Navbar />
      <GuestRoutes />
      <Footer />
    </div>
  );
};

export default Guest;