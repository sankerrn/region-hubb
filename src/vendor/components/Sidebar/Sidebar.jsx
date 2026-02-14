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
        

        {/* Orders */}
        

        {/* Categories */}
        <li className={styles.menuItem} onClick={toggleCategories}>
          <FaBoxOpen className={styles.icon} />
          {sidebarOpen && <span>My Products</span>}
          {sidebarOpen && (openCategories ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openCategories && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/products" className={styles.link}>
                See Products
              </Link>
            </li>
          </ul>
        )}

        {/* Vendors */}
        <li className={styles.menuItem} onClick={toggleVendors}>
          <FaUser className={styles.icon} />
          {sidebarOpen && <span>Orders</span>}
          {sidebarOpen && (openVendors ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openVendors && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/vieworders" className={styles.link}>
                See Orders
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
              <Link to="/vendor/add-product" className={styles.link}>
                Add Product
              </Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/upload-gallery" className={styles.link}>
                Upload Gallery
              </Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/add-stock" className={styles.link}>
                Add Stock
              </Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/products" className={styles.link}>
                See Products
              </Link>
            </li>
          </ul>
        )}
<li className={styles.menuItem} onClick={toggleVendors}>
          <FaUser className={styles.icon} />
          {sidebarOpen && <span>Reports</span>}
          {sidebarOpen && (openVendors ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openVendors && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/piechart" className={styles.link}>
                Top Selling
              </Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/report" className={styles.link}>
                Sales View
              </Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/vendor/yearly" className={styles.link}>
                Yearly Report
              </Link>
            </li>
          </ul>
        )}
        {/* Transactions */}
        
      </ul>
    </div>
  );
};

export default Sidebar;