import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Sidebar.module.css";
import {
  FaUser,
  FaShoppingCart,
  FaBoxOpen,
  FaMoneyBillWave,
  FaBars,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const Sidebar = ({ sidebarOpen, toggleSidebar }) => {
  const [openCategories, setOpenCategories] = useState(false);
  const [openVendors, setOpenVendors] = useState(false);
  const [openProducts, setOpenProducts] = useState(false);

  const toggleCategories = () => setOpenCategories(!openCategories);
  const toggleVendors = () => setOpenVendors(!openVendors);
  const toggleProducts = () => setOpenProducts(!openProducts);

  return (
    <div className={`${styles.sidebar} ${sidebarOpen ? styles.open : styles.closed}`}>
      <div className={styles.sidebarHeader}>
        <FaBars className={styles.menuIcon} onClick={toggleSidebar} />
      </div>
      <ul className={styles.menu}>
        {/* Users */}
        <li className={styles.menuItem}>
          <FaUser className={styles.icon} />
          {sidebarOpen && <span>Users</span>}
        </li>

        {/* Orders */}
        <li className={styles.menuItem}>
          <FaShoppingCart className={styles.icon} />
          {sidebarOpen && <span>Orders</span>}
        </li>

        {/* Categories */}
        <li className={styles.menuItem} onClick={toggleCategories}>
          <FaBoxOpen className={styles.icon} />
          {sidebarOpen && <span>Categories</span>}
          {sidebarOpen && (openCategories ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openCategories && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/admin/add-category" className={styles.link}>
                Add Category
              </Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/admin/see-category" className={styles.link}>
                See Category
              </Link>
            </li>
          </ul>
        )}

        {/* Vendors */}
        <li className={styles.menuItem} onClick={toggleVendors}>
          <FaUser className={styles.icon} />
          {sidebarOpen && <span>Vendors</span>}
          {sidebarOpen && (openVendors ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openVendors && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/admin/see-vendors" className={styles.link}>
                See Vendors
              </Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/admin/vendorrequests" className={styles.link}>
                Accept Requests
              </Link>
            </li>
          </ul>
        )}

        {/* Products */}
        <li className={styles.menuItem} onClick={toggleProducts}>
          <FaBoxOpen className={styles.icon} />
          {sidebarOpen && <span>Products</span>}
          {sidebarOpen && (openProducts ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openProducts && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/admin/see-products" className={styles.link}>
                See Products
              </Link>
            </li>
          </ul>
        )}

        {/* Transactions */}
        <li className={styles.menuItem}>
          <FaMoneyBillWave className={styles.icon} />
          {sidebarOpen && <span>Transactions</span>}
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;