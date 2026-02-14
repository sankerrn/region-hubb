import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaShoppingCart } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { FiBell } from "react-icons/fi";
import { MdLocationOn } from "react-icons/md";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState(""); // State to store the search query
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`../user/search?query=${encodeURIComponent(searchQuery)}`); // Navigate to the search results page
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logo}>
          <MdLocationOn size={28} style={styles.logoIcon} />
          <span style={styles.logoText}>RegionHub</span>
        </div>

        {/* Navigation Links */}
        <nav style={styles.nav}>
          <Link to="/user/viewproducts" style={styles.link}>Home</Link>
          <Link to="/user/orders/products" style={styles.link}>My Orders</Link>
        </nav>

        {/* Search Box */}
        <form onSubmit={handleSearch} style={styles.searchBox}>
          <input
            type="text"
            placeholder="Search products or shops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchButton}>
            <FiSearch style={styles.searchIcon} />
          </button>
        </form>

        {/* Cart & Profile Icons */}
        <div style={styles.icons}>
  <Link to="/user/complaintstatus" title="Complaint Status">
    <FiBell size={24} style={styles.icon} />
  </Link>
  <Link to="/user/cart" title="Cart">
    <FaShoppingCart size={26} style={styles.icon} />
  </Link>
  <Link to="/user/myprofile" title="My Profile">
    <FaUserCircle size={30} style={styles.icon} />
  </Link>
</div>

      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: "#fff", // White background
    padding: "15px 0",
    borderBottom: "2px solid #e0e0e0",
    position: "fixed",
    top: "0",
    width: "100%",
    zIndex: "1000",
    boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
  },
  
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    fontWeight: "bold",
    fontSize: "20px",
    color: "#000",
  },
  logoIcon: {
    color: "#000", // Changed to Black for a Classy Look
    marginRight: "5px",
  },
  logoText: {
    fontWeight: "bold",
    fontSize: "22px",
    letterSpacing: "1px",
  },
  nav: {
    display: "flex",
    gap: "30px",
  },
  link: {
    textDecoration: "none",
    color: "#000",
    fontWeight: "bold",
    fontSize: "16px",
    transition: "color 0.3s ease",
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    padding: "5px 10px",
    borderRadius: "20px",
    width: "300px",
    position: "relative",
  },
  searchInput: {
    border: "none",
    outline: "none",
    background: "none",
    width: "100%",
    fontSize: "14px",
    padding: "5px",
  },
  searchIcon: {
    color: "#555",
    position: "absolute",
    right: "10px",
  },
  icons: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  icon: {
    color: "#000",
    cursor: "pointer",
  }
 
};



export default Header;
