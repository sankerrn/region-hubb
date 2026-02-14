import React from "react";
import styles from "./Navbar.module.css";
import { FaSignOutAlt } from "react-icons/fa";
import { Link } from "react-router-dom"; // assuming you're using react-router

const Navbar = () => {
  return (
    <div className={styles.navbar}>
      <div className={styles.logo}>RegionHub</div>

      <div className={styles.navLinks}>
      <Link to="/delivery/orders" className={styles.navLink}>New Orders</Link>
        <Link to="/delivery/deliveries" className={styles.navLink}>My Deliveries</Link>
        <Link to="/delivery/myprofile" className={styles.navLink}>My Profile</Link>
        <Link to="/" className={styles.logoutLink}>
          <FaSignOutAlt className={styles.logoutIcon} />
          <span className={styles.logoutText}>Logout</span>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
