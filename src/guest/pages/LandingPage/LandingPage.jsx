import React from 'react';
import styles from './Landing.module.css';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <span role="img" aria-label="pin"></span> RegionHub
        </div>
        <div className={styles.navLinks}>
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">My Orders</a>
        </div>
      </nav>

      <div className={styles.hero}>
      <h1>RegionHub</h1>
        <h2>Explore Products Near You</h2>
        <div className={styles.buttons}>
          <Link to="/guest/login" className={styles.button}>Login</Link>
          <Link to="/guest/user-signup" className={styles.button}>Register as User</Link>
          <Link to="/guest/vendor-request" className={styles.button}>Become Vendor</Link>
          <Link to="/guest/delivery-request" className={styles.button}>Become Delivery Boy</Link>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p><strong>RegionHub</strong> — Discover Local. Support Local.</p>
          <p>&copy; {new Date().getFullYear()} RegionHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
