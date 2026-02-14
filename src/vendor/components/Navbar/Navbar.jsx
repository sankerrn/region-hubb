import React from "react";
import styles from "./Navbar.module.css";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom"; // ⬅️ Import Link

const Navbar = () => {
  return (
    <div className={styles.navbar}>
      <div className={styles.logo}>RegionHub</div>
      <Link to="/vendor/myprofile" className={styles.profileLink}> {/* ⬅️ Wrap icon in Link */}
        <FaUserCircle className={styles.profileIcon} />
      </Link>
    </div>
  );
};

export default Navbar;
