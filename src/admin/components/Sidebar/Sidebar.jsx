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
  FaFileExcel,
} from "react-icons/fa";

const Sidebar = ({ sidebarOpen, toggleSidebar }) => {
  const [openCategories, setOpenCategories] = useState(false);
  const [openVendors, setOpenVendors] = useState(false);
  const [openProducts, setOpenProducts] = useState(false);
  const [openReports, setOpenReports] = useState(false);
  const [openComplaints, setOpenComplaints] = useState(false);
  const [openDownloads, setOpenDownloads] = useState(false); // 👈 New state

  const toggleCategories = () => setOpenCategories(!openCategories);
  const toggleVendors = () => setOpenVendors(!openVendors);
  const toggleProducts = () => setOpenProducts(!openProducts);
  const toggleReports = () => setOpenReports(!openReports);
  const toggleComplaints = () => setOpenComplaints(!openComplaints);
  const toggleDownloads = () => setOpenDownloads(!openDownloads); // 👈 Toggle for Excel section

  return (
    <div className={`${styles.sidebar} ${sidebarOpen ? styles.open : styles.closed}`}>
      <div className={styles.sidebarHeader}>
        <FaBars className={styles.menuIcon} onClick={toggleSidebar} />
      </div>
      <ul className={styles.menu}>

        {/* Categories */}
        <li className={styles.menuItem} onClick={toggleCategories}>
          <FaBoxOpen className={styles.icon} />
          {sidebarOpen && <span>Categories</span>}
          {sidebarOpen && (openCategories ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openCategories && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/admin/insertcategory" className={styles.link}>
                Add Category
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
              <Link to="/admin/see-vendors" className={styles.link}>See Vendors</Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/admin/vendorrequests" className={styles.link}>Accept Requests</Link>
            </li>
          </ul>
        )}

        {/* Delivery Person */}
        <li className={styles.menuItem} onClick={toggleProducts}>
          <FaBoxOpen className={styles.icon} />
          {sidebarOpen && <span>Delivery Person</span>}
          {sidebarOpen && (openProducts ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openProducts && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/admin/delivery-request" className={styles.link}>Accept Requests</Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/admin/see-deliveryboys" className={styles.link}>See Delivery Persons</Link>
            </li>
          </ul>
        )}

        {/* Reports */}
        <li className={styles.menuItem} onClick={toggleReports}>
          <FaBoxOpen className={styles.icon} />
          {sidebarOpen && <span>Reports</span>}
          {sidebarOpen && (openReports ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openReports && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/admin/mostsold" className={styles.link}>Most Sold Stat</Link>
            </li>
            <li className={styles.subMenuItem}>
              <Link to="/admin/top-vendors" className={styles.link}>Top Vendors</Link>
            </li>
          </ul>
        )}

        {/* Complaints */}
        <li className={styles.menuItem} onClick={toggleComplaints}>
          <FaBoxOpen className={styles.icon} />
          {sidebarOpen && <span>Complaints</span>}
          {sidebarOpen && (openComplaints ? <FaChevronUp className={styles.chevron} /> : <FaChevronDown className={styles.chevron} />)}
        </li>
        {openComplaints && sidebarOpen && (
          <ul className={styles.subMenu}>
            <li className={styles.subMenuItem}>
              <Link to="/admin/user-complaints" className={styles.link}>User Complaints</Link>
            </li>
          </ul>
        )}

        {/* ✅ Excel Downloads Section */}
        
        
      </ul>
    </div>
  );
};

export default Sidebar;
