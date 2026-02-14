import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { MdLocationOn, MdEmail, MdPhone } from "react-icons/md";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Logo + About */}
        <div style={styles.column}>
          <h2 style={styles.logo}>📍 RegionHub</h2>
          <p style={styles.desc}>
            Your local shopping companion. Discover the best around you with real-time drops from nearby vendors.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.column}>
          <h3 style={styles.title}>Quick Links</h3>
          <a href="/user/viewproducts" style={styles.link}>Products</a>
          <a href="/user/orders/products" style={styles.link}>My Orders</a>
          <a href="/user/myprofile" style={styles.link}>My Profile</a>
          <a href="/user/complaintstatus" style={styles.link}>Complaints</a>
        </div>

        {/* Contact */}
        <div style={styles.column}>
          <h3 style={styles.title}>Contact</h3>
          <p style={styles.contact}><MdLocationOn /> Kerala, India</p>
          <p style={styles.contact}><MdPhone /> +91 98765 43210</p>
          <p style={styles.contact}><MdEmail /> support@regionhub.com</p>
          <div style={styles.socials}>
            <FaFacebook style={styles.socialIcon} />
            <FaInstagram style={styles.socialIcon} />
            <FaTwitter style={styles.socialIcon} />
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div style={styles.bottomBar}>
        <p style={styles.bottomText}>© {new Date().getFullYear()} RegionHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#f5f5f5",
    color: "#333",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
    borderTop: "1px solid #ddd",
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    maxWidth: "1200px",
    margin: "auto",
    padding: "40px 20px",
  },
  column: {
    flex: "1",
    minWidth: "250px",
    marginBottom: "20px",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#000",
    marginBottom: "10px",
  },
  desc: {
    fontSize: "14px",
    color: "#666",
    lineHeight: "1.6",
  },
  title: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#000",
  },
  link: {
    display: "block",
    textDecoration: "none",
    color: "#555",
    fontSize: "14px",
    marginBottom: "8px",
    transition: "color 0.3s",
  },
  contact: {
    fontSize: "14px",
    marginBottom: "8px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "#555",
  },
  socials: {
    display: "flex",
    gap: "12px",
    marginTop: "10px",
  },
  socialIcon: {
    fontSize: "18px",
    color: "#333",
    cursor: "pointer",
    transition: "color 0.3s",
  },
  bottomBar: {
    borderTop: "1px solid #ddd",
    textAlign: "center",
    padding: "15px 0",
    backgroundColor: "#fafafa",
  },
  bottomText: {
    fontSize: "13px",
    color: "#999",
  },
};

export default Footer;
