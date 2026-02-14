import React from "react";
import styles from "./Navbar.module.css";
import { FaSignOutAlt } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className={styles.navbar}>
      <div className={styles.logo}>RegionHub</div>
      <FaSignOutAlt className={styles.logoutIcon} />
    </div>
  );
};

export default Navbar;