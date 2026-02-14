import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p>&copy; 2023 RegionHub. All rights reserved.</p>
        <p>Made with ❤️ by Your Team</p>
      </div>
    </footer>
  );
};

export default Footer;