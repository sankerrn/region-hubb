import React, { useState } from "react";
import styles from "./App.module.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import VendorRoutes from "../routes/VendorRoutes";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className={styles.container}>
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`${styles.mainContent} ${sidebarOpen ? styles.open : styles.closed}`}
      >
        <Navbar />
        <div className={styles.content}>
          <VendorRoutes />
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;