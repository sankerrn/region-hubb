import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p>&copy; {currentYear} RegionHub. All rights reserved.</p>
        <p>Empowering Local Businesses.</p>
      </div>
    </footer>
  );
};

export default Footer;
